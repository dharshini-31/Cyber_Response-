// Free tier alternative: Convert image to compressed Base64 string
export const uploadEvidence = (file) => {
    return new Promise((resolve, reject) => {
        if (!file) {
            resolve(null);
            return;
        }

        // 1. Check if it's an image
        if (!file.type.startsWith('image/')) {
            reject(new Error("Only image files (JPG, PNG) are allowed for free storage."));
            return;
        }

        const reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target.result;

            img.onload = () => {
                // 2. Create Canvas for compression
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                // 3. Resize if too big (Max 800px)
                const MAX_DIMENSION = 800;
                if (width > height) {
                    if (width > MAX_DIMENSION) {
                        height *= MAX_DIMENSION / width;
                        width = MAX_DIMENSION;
                    }
                } else {
                    if (height > MAX_DIMENSION) {
                        width *= MAX_DIMENSION / height;
                        height = MAX_DIMENSION;
                    }
                }

                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // 4. Compress to JPEG at 60% quality
                // This usually results in < 50KB string
                const base64String = canvas.toDataURL('image/jpeg', 0.6);
                console.log("Image compressed. Params:", width, "x", height);
                resolve(base64String);
            };

            img.onerror = (err) => {
                console.error("Image load error:", err);
                reject(new Error("Failed to process image."));
            };
        };

        reader.onerror = (err) => {
            console.error("File read error:", err);
            reject(new Error("Failed to read file."));
        };
    });
};
