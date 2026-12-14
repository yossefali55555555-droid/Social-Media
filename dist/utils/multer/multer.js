import multer, { diskStorage } from "multer";
import fs from "fs/promises";
import { fileTypeFromBuffer, fileTypeFromFile } from "file-type";
import { AppError } from "../error.handle.js";
export const imageMimeTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/svg+xml',
    'image/avif',
    'image/apng',
    'image/bmp',
    'image/tiff',
    'image/x-icon',
    'image/vnd.microsoft.icon',
    'image/heic',
    'image/heif',
];
export var storageenum;
(function (storageenum) {
    storageenum[storageenum["hard"] = 0] = "hard";
    storageenum[storageenum["memory"] = 1] = "memory";
})(storageenum || (storageenum = {}));
export const uploadfile = (dest = "./uploads", choice = 2) => {
    let storage;
    switch (choice) {
        case 1:
            storage = diskStorage({
                destination: async (req, file, cb) => {
                    const user_id = req.user?._id?.toString() || "guestID";
                    const folder_name = `./uploads${dest}_${user_id}`;
                    try {
                        await fs.access(folder_name);
                    }
                    catch (err) {
                        await fs.mkdir(folder_name, {
                            recursive: true
                        });
                    }
                    cb(null, folder_name);
                },
                filename: (req, file, cb) => {
                    const username = req.user?.username || "guestNAME";
                    const filename = username + "_" + Date.now() + "_" + file.originalname;
                    cb(null, filename);
                }
            });
            break;
        case 2:
            storage = multer.memoryStorage();
            break;
        default:
            storage = multer.memoryStorage();
            break;
    }
    return multer({
        storage,
        limits: {
            fileSize: 100 * 1024 * 1024,
            files: 5
        },
    });
};
