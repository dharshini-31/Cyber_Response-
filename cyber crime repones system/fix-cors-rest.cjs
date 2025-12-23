const { GoogleAuth } = require('google-auth-library');
const https = require('https');
const fs = require('fs');

const KEY_FILE = 'service-account.json';
const CORS_FILE = 'cors.json';

const BUCKETS_TO_TRY = [
    'cyber-crime-78b4d.appspot.com',
    'cyber-crime-78b4d.firebasestorage.app',
    'staging.cyber-crime-78b4d.appspot.com'
];

async function updateCors() {
    console.log("🛠️ Starting Low-Level CORS Fixer...");

    if (!fs.existsSync(KEY_FILE)) {
        console.error("❌ " + KEY_FILE + " is missing.");
        return;
    }

    const auth = new GoogleAuth({
        keyFile: KEY_FILE,
        scopes: ['https://www.googleapis.com/auth/cloud-platform']
    });

    const client = await auth.getClient();
    const headers = await client.getRequestHeaders();

    const corsConfig = JSON.parse(fs.readFileSync(CORS_FILE, 'utf8'));

    for (const bucket of BUCKETS_TO_TRY) {
        console.log(`\n🔍 Checking Bucket: ${bucket}`);

        // 1. Check if bucket exists (GET Metadata)
        const exists = await new Promise((resolve) => {
            const req = https.request(
                `https://storage.googleapis.com/storage/v1/b/${bucket}`,
                { method: 'GET', headers: headers },
                (res) => {
                    resolve(res.statusCode === 200);
                }
            );
            req.on('error', () => resolve(false));
            req.end();
        });

        if (!exists) {
            console.log(`   ❌ Bucket not found or access denied.`);
            continue;
        }

        console.log(`   ✅ Bucket FOUND! Applying CORS...`);

        // 2. Patch CORS
        await new Promise((resolve) => {
            const req = https.request(
                `https://storage.googleapis.com/storage/v1/b/${bucket}`,
                {
                    method: 'PATCH',
                    headers: { ...headers, 'Content-Type': 'application/json' }
                },
                (res) => {
                    let data = '';
                    res.on('data', c => data += c);
                    res.on('end', () => {
                        if (res.statusCode === 200) {
                            console.log(`   🎉 SUCCESS! CORS Updated.`);
                        } else {
                            console.log(`   ⚠️ Update Failed (${res.statusCode}): ${data}`);
                        }
                        resolve();
                    });
                }
            );
            req.write(JSON.stringify({ cors: corsConfig }));
            req.end();
        });

        return; // Stop after success
    }

    console.log("\n❌ Could not find/update any bucket.");
}

updateCors();
