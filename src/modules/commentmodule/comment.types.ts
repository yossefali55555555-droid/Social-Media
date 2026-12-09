import type { Types } from "mongoose";
import type { IpostFile, Ireaction } from "../postmodule/post.types.js";

export interface Icomment {
    _id: Types.ObjectId
    content?: string
    attachment?: IpostFile
    postId: Types.ObjectId
    createdBy: Types.ObjectId
    reactions: Ireaction[]
    updatedBy?: Types.ObjectId
    deletedAt?: Date
    deletedBy?: Types.ObjectId
}