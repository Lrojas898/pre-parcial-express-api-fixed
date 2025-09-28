import mongoose, { mongo } from "mongoose";

export interface Board {

    name: string, 
    description: string, 
    createdAt: Date
}

export interface BoardDocument extends Board, mongoose.Document {
    _id: mongoose.Types.ObjectId;
    __v: number;
}
const boardSchema = new mongoose.Schema({

    name: {type: String, required : true},
    description: {type: String, required : true},
    createdAt: {type: Date, required : true},

});

export const boardModel = mongoose.model<BoardDocument>("Board", boardSchema); 

