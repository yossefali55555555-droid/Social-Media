import { isValidObjectId, type HydratedDocument } from "mongoose";
import { commentmodel } from "../../DB/models/comment.model.js";
import { postmodel } from "../../DB/models/post.model.js";
import { AppError, badrequest } from "../../utils/error.handle.js";
import { postservice } from "../postmodule/post.service.js";
import type { Iuser } from "../usermodule/user.types.js";

class commentservices {

    // بيجيب الكومنت بالـ id، ولو مش موجود يرمي 404
    findcomment = async (commentId: string) => {
        if (!isValidObjectId(commentId)) {
            throw new badrequest("invalid comment id")
        }
        const comment = await commentmodel.findById(commentId)
        if (!comment) {
            throw new AppError("comment not found", 404)
        }
        return comment
    }

    // Create Comment
    createcomment = async (user: HydratedDocument<Iuser>, postId: string, content: string) => {
        if (!content) {
            throw new badrequest("content is required")
        }
        // getpost بتتأكد إن البوست موجود وإنك تقدر تشوفه
        const post = await postservice.getpost(user, postId)

        const comment = await commentmodel.create({
            content,
            postId: post._id,
            createdBy: user._id
        })
        return comment
    }

    // Get Post Comments
    getpostcomments = async (user: HydratedDocument<Iuser>, postId: string) => {
        const post = await postservice.getpost(user, postId)
        const comments = await commentmodel.find({ postId: post._id })
        return comments
    }

    // Get Single Comment
    getcomment = async (commentId: string) => {
        const comment = await this.findcomment(commentId)
        return comment
    }

    // Update Comment: صاحب الكومنت بس
    updatecomment = async (user: HydratedDocument<Iuser>, commentId: string, content: string) => {
        const comment = await this.findcomment(commentId)

        if (!comment.createdBy.equals(user._id)) {
            throw new AppError("you can only update your own comment", 403)
        }

        comment.content = content
        await comment.save()
        return comment
    }

    // Delete Comment: صاحب الكومنت أو صاحب البوست
    deletecomment = async (user: HydratedDocument<Iuser>, commentId: string) => {
        const comment = await this.findcomment(commentId)
        const post = await postmodel.findById(comment.postId)

        const iscommentowner = comment.createdBy.equals(user._id)
        const ispostowner = post?.createdBy.equals(user._id)

        if (!iscommentowner && !ispostowner) {
            throw new AppError("you can not delete this comment", 403)
        }

        await comment.deleteOne()
        return {}
    }
}

export const commentservice = new commentservices()