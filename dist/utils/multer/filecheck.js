import express, {} from "express";
import { imageMimeTypes, storageenum } from "./multer.js";
import { fileTypeFromBuffer, fileTypeFromFile } from "file-type";
import { AppError } from "../error.handle.js";
export const filecheck = (storagetype = storageenum.hard) => {
    return async (req, res, next) => {
        const file = req.file;
        let data;
        if (storagetype == storageenum.memory) {
            data = await fileTypeFromBuffer(file.buffer);
        }
        else {
            data = await fileTypeFromFile(file.path);
        }
        if (!data) {
            throw new AppError("file type not included");
        }
        const mimetype = data.mime;
        if (!imageMimeTypes.includes(mimetype)) {
            throw new AppError("file type not included");
        }
        next();
    };
};
