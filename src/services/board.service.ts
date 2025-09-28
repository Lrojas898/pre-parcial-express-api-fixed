// services/board.service.ts
import { Types } from "mongoose";
import { Board, BoardDocument, boardModel } from "../models/board.model";
import { 
    BoardCreateInput, 
    BoardUpdateInput, 
    BoardOutput 
} from "../interfaces/board.types";

class BoardService {
    async create(boardData: BoardCreateInput): Promise<BoardOutput> {
        try {
            const newBoard = new boardModel({
                ...boardData,
                createdAt: new Date(),
            });
            const createdBoard = await newBoard.save();
            return this.toOutput(createdBoard);
        } catch (error) {
            throw error;
        }
    }

    async getAll(): Promise<BoardOutput[]> {
        try {
            const boards = await boardModel.find().exec();
            return boards.map(board => this.toOutput(board));
        } catch (error) {
            throw error;
        }
    }

    async getById(id: string): Promise<BoardOutput | { message: string } | null> {
        try {
            if (!this.isIdFormatValid(id)) {
                return { message: "ID de board inválido" };
            }
            const exists = await this.doesBoardExists(id);
            if (!exists) {
                return { message: "Board no encontrado" };
            }
            const board = await boardModel.findById(id).exec();
            return board ? this.toOutput(board) : null;
        } catch (error) {
            throw error;
        }
    }

    async deleteById(id: string): Promise<BoardOutput | { message: string } | null> {
        try {
            if (!this.isIdFormatValid(id)) {
                return { message: "ID de board inválido" };
            }
            const exists = await this.doesBoardExists(id);
            if (!exists) {
                return { message: "Board no encontrado" };
            }
            const board = await boardModel.findByIdAndDelete(id).exec();
            return board ? this.toOutput(board) : null;
        } catch (error) {
            throw error;
        }
    }

    async updateById(id: string, updateData: BoardUpdateInput): Promise<BoardOutput | { message: string } | null> {
        try {
            if (!this.isIdFormatValid(id)) {
                return { message: "ID de board inválido" };
            }
            const exists = await this.doesBoardExists(id);
            if (!exists) {
                return { message: "Board no encontrado" };
            }

            const updateFields: any = {};
            if (updateData.name !== undefined) {
                updateFields.name = updateData.name;
            }
            if (updateData.description !== undefined) {
                updateFields.description = updateData.description;
            }

            const updatedBoard = await boardModel.findByIdAndUpdate(
                id,
                updateFields,
                { new: true, runValidators: true }
            ).exec();

            return updatedBoard ? this.toOutput(updatedBoard) : null;
        } catch (error) {
            throw error;
        }
    }

    // === FUNCIONES AUXILIARES ===
    private isIdFormatValid(id: string): boolean {
        return Types.ObjectId.isValid(id);
    }

    private async doesBoardExists(id: string): Promise<boolean> {
        if (!this.isIdFormatValid(id)) {
            return false;
        }
        const board = await boardModel.findById(id).exec();
        return board !== null;
    }

    private toOutput(board: BoardDocument): BoardOutput {
        return {
            id: board._id.toString(),
            name: board.name,
            description: board.description,
            createdAt: board.createdAt.toISOString()
        };
    }
}

export const boardService = new BoardService();