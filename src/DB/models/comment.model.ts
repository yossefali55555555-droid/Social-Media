import { model, Schema, Types } from "mongoose";
import type { Icomment } from "../../modules/commentmodule/comment.types.js";
import { reactionschema } from "./post.model.js";

const commentschema = new Schema<Icomment>({
    content: {
        type: String,
        trim: true,
        minlength: 1,
        maxlength: 2000,
        // الكومنت لازم يبقى فيه كلام أو ملف
        required: function (this: Icomment) {
            return !this.attachment
        }
    },
    attachment: {
        fileId: String,
        url: String
    },
    postId: {
        type: Types.ObjectId,
        ref: "posts",
        required: true
    },
    createdBy: {
        type: Types.ObjectId,
        ref: "users",
        required: true
    },
    reactions: {
        type: [reactionschema],
        default: []
    },
    updatedBy: {
        type: Types.ObjectId,
        ref: "users"
    },
    deletedAt: Date,
    deletedBy: {
        type: Types.ObjectId,
        ref: "users"
    }
}, {
    timestamps: true
})

// soft delete: الكومنت المحذوف مايظهرش
commentschema.pre(["findOne", "find", "findOneAndUpdate", "updateOne", "updateMany", "countDocuments"], function () {
    const query = this.getQuery()
    if (query.deletedAt === undefined) {
        this.setQuery({ ...query, deletedAt: { $exists: false } })
    }
})

export const commentmodel = model<Icomment>("comments", commentschema)