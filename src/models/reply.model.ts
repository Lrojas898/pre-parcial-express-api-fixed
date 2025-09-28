
import mongoose from "mongoose";

export interface Reply {
    message: string;
    createdAt: Date;
}


export const ReplySchema = new mongoose.Schema({
    message: { type: String, required: true },
    createdAt: { type: Date, required: true, default: () => new Date() }
});