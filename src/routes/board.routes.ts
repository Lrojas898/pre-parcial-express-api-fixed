// routes/board.routes.ts
import express from "express";
import {
    createBoard,
    getAllBoards,
    getBoardById,
    updateBoard,
    deleteBoard
} from "../controllers/board.controller";

const router = express.Router();

router.post("/", createBoard);       

// GET /api/boards
router.get("/", getAllBoards);

// GET /api/boards/:id
router.get("/:id", getBoardById);

// PUT /api/boards/:id
router.put("/:id", updateBoard);

// DELETE /api/boards/:id
router.delete("/:id", deleteBoard);

export default router;