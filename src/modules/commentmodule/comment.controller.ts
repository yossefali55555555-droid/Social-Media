import { Router } from "express";
import { auth } from "../../middleware/auth.middleware.js";
import { commentservice } from "./comment.service.js";

const commentrouter = Router()

export const commentRoutes = {
    base: "/comments",
    postcomments: "/post/:postId",
    onecomment: "/:commentId"
}

// Create Comment
commentrouter.post(commentRoutes.postcomments, auth, async (req, res) => {
    const postId = req.params.postId as string
    const { content } = req.body
    const data = await commentservice.createcomment(req.user!, postId, content)
    res.success(data, "comment created")
})

// Get Post Comments
commentrouter.get(commentRoutes.postcomments, auth, async (req, res) => {
    const postId = req.params.postId as string
    const data = await commentservice.getpostcomments(req.user!, postId)
    res.success(data)
})

// Get Single Comment
commentrouter.get(commentRoutes.onecomment, auth, async (req, res) => {
    const commentId = req.params.commentId as string
    const data = await commentservice.getcomment(commentId)
    res.success(data)
})

// Update Comment
commentrouter.patch(commentRoutes.onecomment, auth, async (req, res) => {
    const commentId = req.params.commentId as string
    const { content } = req.body
    const data = await commentservice.updatecomment(req.user!, commentId, content)
    res.success(data, "comment updated")
})

// Delete Comment
commentrouter.delete(commentRoutes.onecomment, auth, async (req, res) => {
    const commentId = req.params.commentId as string
    const data = await commentservice.deletecomment(req.user!, commentId)
    res.success(data, "comment deleted")
})

export default commentrouter