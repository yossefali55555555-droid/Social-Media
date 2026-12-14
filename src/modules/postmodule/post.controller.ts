import { Router } from "express";
import type { Express } from "express";
import { auth } from "../../middleware/auth.middleware.js";
import { uploadfile } from "../../utils/multer/multer.js";
import { postservice } from "./post.service.js";
import { MAX_POST_FILES } from "./post.validation.js";

const postrouter = Router()

export const postRoutes = {
    base: "/posts",
    create: "/create",
    myposts: "/my-posts",
    onepost: "/:postId"
}

// رفع الملفات: لحد 5 ملفات تحت اسم attachments
const upload = uploadfile("/posts", 2).array("attachments", MAX_POST_FILES)

// Create Post
postrouter.post(postRoutes.create, auth, upload, async (req, res) => {
    const { body } = req
    const files = req.files as Express.Multer.File[]
    const data = await postservice.createpost(req.user!, body, files)
    res.success(data, "post created")
})

// Get All Posts
postrouter.get(postRoutes.myposts, auth, async (req, res) => {
    const data = await postservice.getmyposts(req.user!)
    res.success(data)
})

// Get Single Post
postrouter.get(postRoutes.onepost, auth, async (req, res) => {
    const postId = req.params.postId as string
    const data = await postservice.getpost(req.user!, postId)
    res.success(data)
})

// Update Post
postrouter.patch(postRoutes.onepost, auth, upload, async (req, res) => {
    const postId = req.params.postId as string
    const { body } = req
    const files = req.files as Express.Multer.File[]
    const data = await postservice.updatepost(req.user!, postId, body, files)
    res.success(data, "post updated")
})

// Delete Post
postrouter.delete(postRoutes.onepost, auth, async (req, res) => {
    const postId = req.params.postId as string
    const data = await postservice.deletepost(req.user!, postId)
    res.success(data, "post deleted")
})

export default postrouter