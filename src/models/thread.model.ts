
import mongoose from "mongoose";
import { Reply, ReplySchema } from "./reply.model"; 

export interface Thread {
    title: string;
    content: string;
    createdAt: Date;
    boardId: mongoose.Types.ObjectId;
    replies: Reply[];
}

export interface ThreadDocument extends Thread, mongoose.Document {
    _id: mongoose.Types.ObjectId;
    __v: number;
}

const ThreadSchema = new mongoose.Schema({
    title: { type: String, required: true },          
    content: { type: String, required: true },        
    createdAt: { type: Date, required: true },
    boardId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Board",
        required: true
    },
    replies: [ReplySchema] 
});

export const threadModel = mongoose.model<ThreadDocument>("Thread", ThreadSchema);