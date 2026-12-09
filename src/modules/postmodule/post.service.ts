import { toFile } from "@imagekit/nodejs";
import { isValidObjectId, Types, type HydratedDocument } from "mongoose";
import { FriendRequestModel } from "../../DB/models/friendrequest.js";
import { postmodel } from "../../DB/models/post.model.js";
import { usermodel } from "../../DB/models/user.model.js";
import { AppError, badrequest } from "../../utils/error.handle.js";
import { imagekit } from "../../utils/imageKit/imagekit.js";
import { status, type Iuser } from "../usermodule/user.types.js";
import { availabilityenum, type Hpost, type Ipost, type IpostFile } from "./post.types.js";
import { MAX_POST_FILES, type createpostdata } from "./post.validation.js";
import type { Express } from "express";

class postservices {

    // ياخد "id1,id2" ويرجّع array من IDs متأكدين إنهم مستخدمين موجودين
    checktags = async (userid: string, tags: string) => {
        let ids = tags.split(",").map((id) => id.trim())
        ids = ids.filter((id) => id !== "" && id !== userid)
        ids = [...new Set(ids)]

        for (const id of ids) {
            if (!isValidObjectId(id)) {
                throw new badrequest(`invalid id: ${id}`)
            }
        }

        const users = await usermodel.find({ _id: { $in: ids } })
        if (users.length !== ids.length) {
            throw new AppError("some tagged users not found", 404)
        }

        return ids.map((id) => new Types.ObjectId(id))
    }

    // نفس طريقة رفع صورة البروفايل، بس على كذا ملف
    uploadfiles = async (userid: string, files: Express.Multer.File[]) => {
        const attachments: IpostFile[] = []

        for (const file of files) {
            const uploaded = await imagekit.files.upload({
                file: await toFile(file.buffer, file.originalname),
                fileName: file.originalname,
                folder: `/posts/${userid}`,
                useUniqueFileName: true
            })
            if (!uploaded.fileId || !uploaded.url) {
                throw new Error("file upload failed")
            }
            attachments.push({ fileId: uploaded.fileId, url: uploaded.url })
        }

        return attachments
    }

    // بيجيب البوست بالـ id، ولو مش موجود يرمي 404
    findpost = async (postId: string) => {
        if (!isValidObjectId(postId)) {
            throw new badrequest("invalid post id")
        }
        const post = await postmodel.findById(postId)
        if (!post) {
            throw new AppError("post not found", 404)
        }
        return post
    }

    // هل اليوزر ده يقدر يشوف البوست ده؟
    cansee = async (user: HydratedDocument<Iuser>, post: Hpost) => {
        if (post.createdBy.equals(user._id)) return true
        if (post.availability === availabilityenum.public) return true
        if (post.availability === availabilityenum.onlyme) return false
        const friend = await FriendRequestModel.findOne({
            $or: [
                { from: user._id, to: post.createdBy },
                { from: post.createdBy, to: user._id }
            ],
            status: status.approved
        })
        return friend ? true : false
    }

    // Create Post
    createpost = async (user: HydratedDocument<Iuser>, data: createpostdata, files: Express.Multer.File[] = []) => {
        if (!data.content && files.length === 0) {
            throw new badrequest("post must have content or files")
        }

        let tags: Types.ObjectId[] = []
        if (data.tags) {
            tags = await this.checktags(user._id.toString(), data.tags)
        }

        const attachments = await this.uploadfiles(user._id.toString(), files)

        const newpost: Partial<Ipost> = {
            createdBy: user._id,
            attachments,
            tags
        }
        if (data.content) {
            newpost.content = data.content
        }
        if (data.availability !== undefined) {
            newpost.availability = data.availability
        }
        if (data.allowComments) {
            newpost.allowComments = data.allowComments === "true"
        }

        const post = await postmodel.create(newpost)
        return post
    }

    // Get All Posts: بوستات اليوزر اللي عامل login
    getmyposts = async (user: HydratedDocument<Iuser>) => {
        const posts = await postmodel.find({ createdBy: user._id }).sort({ createdAt: -1 })
        return posts
    }

    // Get Single Post
    getpost = async (user: HydratedDocument<Iuser>, postId: string) => {
        const post = await this.findpost(postId)
        const allowed = await this.cansee(user, post)
        if (!allowed) {
            throw new AppError("post not found", 404)
        }
        return post
    }

    // Update Post: صاحب البوست بس
    updatepost = async (user: HydratedDocument<Iuser>, postId: string, data: createpostdata, files: Express.Multer.File[] = []) => {
        const post = await this.findpost(postId)
        if (!post.createdBy.equals(user._id)) {
            throw new AppError("you can only update your own post", 403)
        }

        if (post.attachments.length + files.length > MAX_POST_FILES) {
            throw new badrequest(`post can have at most ${MAX_POST_FILES} files`)
        }

        if (data.content) {
            post.content = data.content
        }
        if (data.availability !== undefined) {
            post.availability = data.availability
        }
        if (data.allowComments) {
            post.allowComments = data.allowComments === "true"
        }
        if (data.tags) {
            post.tags = await this.checktags(user._id.toString(), data.tags)
        }
        if (files.length) {
            const newfiles = await this.uploadfiles(user._id.toString(), files)
            post.attachments.push(...newfiles)
        }

        post.updatedBy = user._id
        await post.save()
        return post
    }

    // Delete Post: صاحب البوست بس (soft delete)
    deletepost = async (user: HydratedDocument<Iuser>, postId: string) => {
        const post = await this.findpost(postId)
        if (!post.createdBy.equals(user._id)) {
            throw new AppError("you can only delete your own post", 403)
        }
        post.deletedAt = new Date()
        post.deletedBy = user._id
        await post.save()
        return {}
    }
}

export const postservice = new postservices()