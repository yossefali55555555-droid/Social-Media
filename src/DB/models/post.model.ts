import { model, Schema, Types } from "mongoose";
import { availabilityenum, reactionenum, type Ipost, type IpostFile, type Ireaction } from "../../modules/postmodule/post.types.js";

// متصدّرة عشان الكومنت هيستخدمها هي كمان
export const reactionschema = new Schema<Ireaction>({
    userId: {
        type: Types.ObjectId,
        ref: "users",
        required: true
    },
    type: {
        type: Number,
        enum: reactionenum,
        required: true
    }
}, { _id: false })

const postfileschema = new Schema<IpostFile>({
    fileId: { type: String, required: true },
    url: { type: String, required: true }
}, { _id: false })

const postschema = new Schema<Ipost>({
    content: {
        type: String,
        trim: true,
        minlength: 1,
        maxlength: 5000,
        // البوست لازم يبقى فيه كلام أو ملف واحد على الأقل
        required: function (this: Ipost) {
            return !this.attachments?.length
        }
    },
    attachments: {
        type: [postfileschema],
        default: []
    },
    createdBy: {
        type: Types.ObjectId,
        ref: "users",
        required: true
    },
    tags: [{
        type: Types.ObjectId,
        ref: "users"
    }],
    reactions: {
        type: [reactionschema],
        default: []
    },
    availability: {
        type: Number,
        enum: availabilityenum,
        default: availabilityenum.public
    },
    allowComments: {
        type: Boolean,
        default: true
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
    timestamps: true,
    strict: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
})

// نفس فكرة الـ soft delete اللي في user.model: البوست المحذوف مايظهرش في أي find
postschema.pre(["findOne", "find", "findOneAndUpdate", "updateOne", "updateMany", "countDocuments"], function () {
    const query = this.getQuery()
    if (query.deletedAt === undefined) {
        this.setQuery({ ...query, deletedAt: { $exists: false } })
    }
})

export const postmodel = model<Ipost>("posts", postschema)