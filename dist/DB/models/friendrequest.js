import { model, Schema, Types } from "mongoose";
import { status } from "../../modules/usermodule/user.types.js";
const friendschem = new Schema({
    to: {
        type: Types.ObjectId,
        ref: "users",
        required: true,
    },
    from: {
        type: Types.ObjectId,
        ref: "users",
        required: true,
    },
    status: {
        type: Number,
        enum: status,
        default: status.pending,
        required: true,
    }
}, {
    timestamps: true
});
friendschem.pre("save", async function () {
    if (this.isNew) {
        const request = await FriendRequestModel.find({
            $or: [
                { to: this.to, from: this.from }, { to: this.from, from: this.to }
            ],
            status: { $in: [status.pending, status.approved] }
        });
        if (request.length) {
            throw new Error("the request mogoood before aslan ya3ny !!");
        }
    }
});
export const FriendRequestModel = model("FrienRequests", friendschem);
