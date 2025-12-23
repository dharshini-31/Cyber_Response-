const { Storage } = require('@google-cloud/storage');
const fs = require('fs');

const KEY_FILENAME = 'service-account.json';
const CORS_FILE = 'cors.json';

const TARGET_BUCKETS = [
    'cyber-crime-78b4d.appspot.com',
    'cyber-crime-78b4d.firebasestorage.app',
    'gs://cyber-crime-78b4d.appspot.com' // Sometimes works with prefix
];

async function applyCors() {
    console.log("🚀 Starting CORS update (Direct Mode)...");

    if (!fs.existsSync(KEY_FILENAME)) {
        console.error("❌ service-account.json required!");
        return;
    }

    const storage = new Storage({ keyFilename: KEY_FILENAME });
    const cors = JSON.parse(fs.readFileSync(CORS_FILE, 'utf8'));

    for (const bucketName of TARGET_BUCKETS) {
        console.log(`\nAttempting bucket: ${bucketName}...`);
        try {
            const bucket = storage.bucket(bucketName);
            await bucket.setCorsConfiguration(cors);
            console.log(`✅ Success! CORS updated for ${bucketName}`);
            return; // Exit on first success
        } catch (error) {
            console.log(`❌ Failed: ${error.message}`);
        }
    }

    console.log("\n⚠️ Could not update any bucket.");
}

applyCors();
