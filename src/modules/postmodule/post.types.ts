import type { HydratedDocument, Types } from "mongoose";

// مين يقدر يشوف البوست
export enum availabilityenum {
    public,
    friends,
    onlyme
}

// أنواع الريأكت (هنستخدمها في البوست والكومنت)
export enum reactionenum {
    like,
    love,
    haha,
    wow,
    sad,
    angry
}

export interface Ireaction {
    userId: Types.ObjectId
    type: reactionenum
}

// كل ملف بيترفع على ImageKit بنخزن الـ fileId عشان نقدر نمسحه بعدين، والـ url عشان نعرضه
export interface IpostFile {
    fileId: string
    url: string
}

export interface Ipost {
    _id: Types.ObjectId
    content?: string
    attachments: IpostFile[]
    createdBy: Types.ObjectId
    tags: Types.ObjectId[]
    reactions: Ireaction[]
    availability: availabilityenum
    allowComments: boolean
    updatedBy?: Types.ObjectId
    deletedAt?: Date
    deletedBy?: Types.ObjectId
}

export type Hpost = HydratedDocument<Ipost>
// التعديل بيقبل نفس الحقول، وكلها اختيارية
