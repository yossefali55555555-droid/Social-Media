import { createReadStream } from "fs";
import { unlink } from "fs/promises";
import { imagekit } from "./imagekit.js";
export const uploadFiles = async (files, folder) => {
    if (!files || files.length === 0) {
        throw new Error("Files not found");
    }
    const uploadedFiles = [];
    try {
        for (const file of files) {
            const uploaded = await imagekit.files.upload({
                file: createReadStream(file.path),
                fileName: file.originalname,
                folder,
                useUniqueFileName: true
            });
            uploadedFiles.push(uploaded);
        }
        return uploadedFiles;
    }
    finally {
        await Promise.all(files.map(file => unlink(file.path).catch(() => { })));
    }
};
