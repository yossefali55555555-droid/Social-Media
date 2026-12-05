import type { HydratedDocument, Types } from "mongoose";

export enum genderenum  {
    male,female
}
export enum providerenum {
    system,google
}
export enum roleenum {
    user,admin
}
export enum status {
    pending,
    approved,
    rejected
} 

export interface IUserFile {
    fileId: string
    name: string
    url: string
    filePath: string
    fileType?: string | undefined
    size?: number | undefined
    thumbnail?: string | undefined
}
export interface Iuser {
     _id: Types.ObjectId;
    username?:String      
    firstname:String 
    lastname :string
    password? :string
    age? : Number | undefined
    profileimage?:string
    gender:genderenum
    provider : providerenum
    role:roleenum
    files:IUserFile[]
    bio? :string | undefined
    confirmedAt:Date
    blockedAt:Date
    email:string
    phone?:string | undefined
    fullname:string
    deletedAt:Date
}


export interface IFrindrequest {
    to :Types.ObjectId,
    from :Types.ObjectId,
    status : status 
}
export type  IFrindrequest1 =HydratedDocument <IFrindrequest>