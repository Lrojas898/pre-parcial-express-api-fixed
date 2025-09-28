// routes/threads.routes.ts
import express from "express";
import {
    createThread,
    getAllThreadsByBoard,
    getThreadById,
    updateThread,
    addReply,
    createThreadPostman,
    getThreadsByBoard,
    addReplyPostman,
    deleteThread,
} from "../controllers/thread.controller";

const router = express.Router();

// POST /api/threads (Postman)
router.post("/", createThreadPostman);

// GET /api/threads/:id (Postman)
router.get("/:id", getThreadById);

// GET /api/threads/board/:boardId (Postman)
router.get("/board/:boardId", getThreadsByBoard);

// DELETE /api/threads/:id (Postman)
router.delete("/:id", deleteThread);

// POST /api/threads/reply (Postman)
router.post("/reply", addReplyPostman);

// Rutas adicionales no usadas por Postman
router.post("/boards/:boardId/threads", createThread);
router.get("/boards/:boardId/threads", getAllThreadsByBoard);
router.put("/threads/:threadId", updateThread);
router.post("/threads/:threadId/replies", addReply); 

export default router;