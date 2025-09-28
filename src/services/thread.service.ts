// services/thread.service.ts
import { Types } from "mongoose";
import { Thread, ThreadDocument, threadModel } from "../models/thread.model";
import { boardService } from "./board.service";
import {
    ThreadCreateInput,
    ThreadUpdateInput,
    ReplyCreateInput,
    ThreadOutput,
    ReplyOutput,
    ThreadCreateInputPostman
} from "../interfaces/thread.types";

class ThreadService {
    async create(boardId: string, threadData: ThreadCreateInput): Promise<ThreadOutput | { message: string }> {
        try {
            if (!this.isIdFormatValid(boardId)) {
                return { message: "ID de board inválido" };
            }

            const boardCheck = await boardService.getById(boardId);
            if (boardCheck === null || ('message' in boardCheck)) {
                return { message: "Board no encontrado" };
            }

            const newThread = new threadModel({
                title: threadData.title,
                content: threadData.content,
                boardId: new Types.ObjectId(boardId),
                createdAt: new Date(),
                replies: []
            });

            const createdThread = await newThread.save();
            return this.toOutput(createdThread);
        } catch (error) {
            throw error;
        }
    }

    async createPostman(inputData: ThreadCreateInputPostman): Promise<ThreadOutput | { message: string }> {

        try {

            if (!this.isIdFormatValid(inputData.boardId)) {
                return { message: "ID de board inválido" };
            }

            const boardCheck = await boardService.getById(inputData.boardId);
            if (boardCheck === null || ('message' in boardCheck)) {
                return { message: "Board no encontrado" };
            }

            const newThread = new threadModel({
                title: inputData.title,
                content: inputData.content,
                boardId: new Types.ObjectId(inputData.boardId),
                createdAt: new Date(),
                replies: []
            });

            const createdThread = await newThread.save();
            return this.toOutput(createdThread);

        } catch (error) {
            throw error;
        }

    }

    async getAllByBoardId(boardId: string): Promise<ThreadOutput[] | { message: string }> {
        try {
            if (!this.isIdFormatValid(boardId)) {
                return { message: "ID de board inválido" };
            }

            const boardCheck = await boardService.getById(boardId);
            if (boardCheck === null || ('message' in boardCheck)) {
                return { message: "Board no encontrado" };
            }

            const threads = await threadModel.find({ boardId }).exec();
            return threads.map(thread => this.toOutput(thread));
        } catch (error) {
            throw error;
        }
    }


    async getThreadsByBoard(boardId: string): Promise<ThreadOutput[] | { message: string }> {

        try {

            if (!this.isIdFormatValid(boardId)) {
                return { message: "ID de board inválido" };
            }

            const boardCheck = await boardService.getById(boardId);
            if (boardCheck === null || ('message' in boardCheck)) {
                return { message: "Board no encontrado" };
            }

            const threads = await threadModel.find({ boardId }).exec();
            return threads.map(thread => this.toOutput(thread));

        } catch (error) {

            throw error;

        }

    }



    async getById(threadId: string): Promise<ThreadOutput | { message: string } | null> {
        try {
            if (!this.isIdFormatValid(threadId)) {
                return { message: "ID de thread inválido" };
            }
            const exists = await this.doesThreadExists(threadId);
            if (!exists) {
                return { message: "Thread no encontrado" };
            }
            const thread = await threadModel.findById(threadId).exec();
            return thread ? this.toOutput(thread) : null;
        } catch (error) {
            throw error;
        }
    }

    async updateById(threadId: string, updateData: ThreadUpdateInput): Promise<ThreadOutput | { message: string } | null> {
        try {
            if (!this.isIdFormatValid(threadId)) {
                return { message: "ID de thread inválido" };
            }
            const exists = await this.doesThreadExists(threadId);
            if (!exists) {
                return { message: "Thread no encontrado" };
            }

            const updateFields: any = {};
            if (updateData.title !== undefined) {
                updateFields.title = updateData.title;
            }
            if (updateData.content !== undefined) {
                updateFields.content = updateData.content;
            }

            const updatedThread = await threadModel.findByIdAndUpdate(
                threadId,
                updateFields,
                { new: true, runValidators: true }
            ).exec();

            return updatedThread ? this.toOutput(updatedThread) : null;
        } catch (error) {
            throw error;
        }
    }

    async addReply(threadId: string, replyData: ReplyCreateInput): Promise<ThreadOutput | { message: string } | null> {
        try {
            if (!this.isIdFormatValid(threadId)) {
                return { message: "ID de thread inválido" };
            }
            const exists = await this.doesThreadExists(threadId);
            if (!exists) {
                return { message: "Thread no encontrado" };
            }

            const updatedThread = await threadModel.findByIdAndUpdate(
                threadId,
                {
                    $push: {
                        replies: {
                            message: replyData.message,
                            createdAt: new Date()
                        }
                    }
                },
                { new: true }
            ).exec();

            return updatedThread ? this.toOutput(updatedThread) : null;
        } catch (error) {
            throw error;
        }
    }

    async addReplyPostman(inputData: ReplyCreateInput): Promise<ReplyOutput | { message: string } | null> {

        try {

            if (!this.isIdFormatValid(inputData.threadId)) {
                return { message: "ID de thread inválido" };
            }
            const exists = await this.doesThreadExists(inputData.threadId);
            if (!exists) {
                return { message: "Thread no encontrado" };
            }

            const threadId = inputData.threadId;
            const replyMessage = inputData.message;

            const updatedThread = await threadModel.findByIdAndUpdate(
                threadId,
                {
                    $push: {
                        replies: {
                            message: replyMessage,
                            createdAt: new Date()
                        }
                    }
                },
                { new: true }
            ).exec();

            return updatedThread ? this.toReplyOutput(updatedThread) : null;

        } catch (error) {

            throw error;

        }



    }


    private isIdFormatValid(id: string): boolean {
        return Types.ObjectId.isValid(id);
    }

    private async doesThreadExists(id: string): Promise<boolean> {
        if (!this.isIdFormatValid(id)) {
            return false;
        }
        const thread = await threadModel.findById(id).exec();
        return thread !== null;
    }

    private toReplyOutput(reply: any): ReplyOutput {
        return {
            ...(reply._id && { id: reply._id.toString() }),
            message: reply.message,
            createdAt: reply.createdAt.toISOString()
        };
    }

    private toOutput(thread: ThreadDocument): ThreadOutput {
        return {
            id: thread._id.toString(),
            title: thread.title,
            content: thread.content,
            createdAt: thread.createdAt.toISOString(),
            boardId: thread.boardId.toString(),
            replies: thread.replies.map(reply => this.toReplyOutput(reply))
        };
    }
}

export const threadService = new ThreadService();