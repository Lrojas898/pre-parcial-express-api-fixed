// controllers/thread.controller.ts
import { Request, Response } from "express";
import { threadService } from "../services/thread.service";
import {
    ThreadCreateInput,
    ThreadUpdateInput,
    ReplyCreateInput,
    ThreadCreateInputPostman
} from "../interfaces/thread.types";
import { threadModel } from "../models/thread.model";


//observese que la controller es la encargada de desempaquetar la informacin de el http request

export const createThread = async (req: Request, res: Response) => {


    try {
        if (!req.params.boardId) {
            return res.status(400).json({ message: "ID de board requerido" });
        }
        const threadData: ThreadCreateInput = req.body;
        const result = await threadService.create(req.params.boardId, threadData);

        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.status(201).json(result);

    } catch (error) {
        res.status(500).json({ error: "Error interno del servidor" });

    }

}


export const createThreadPostman = async (req: Request, res: Response) => {

    try {

        const inputData: ThreadCreateInputPostman = req.body;
        if (!inputData.boardId) {

            return res.status(400).json({ message: "Id de Board Requerido" });

        }

        const result = await threadService.createPostman(inputData);

        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.status(201).json(result);

    } catch (error) {

        res.status(500).json({ error: "Error interno del servidor" });

    }

}



export const getAllThreadsByBoard = async (req: Request, res: Response) => {

    try {
        if (!req.params.boardId) {
            return res.status(400).json({ message: "ID de board requerido" });
        }

        const result = await threadService.getAllByBoardId(req.params.boardId);
        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.json(result);

    } catch (error) {

        res.status(500).json({ error: "Error interno del servidor" });

    }

}


export const getThreadsByBoard = async (req: Request, res: Response) => {

    try {

        if (!req.params.boardId) {
            return res.status(400).json({ message: "ID de board requerido" });
        }

        const result = await threadService.getThreadsByBoard(req.params.boardId);

        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.json(result);

    } catch (error) {

        res.status(500).json({ error: "Error interno del servidor" });

    }



}



export const getThreadById = async (req: Request, res: Response) => {
    try {
        if (!req.params.id) { 
            return res.status(400).json({ message: "ID de thread requerido" }); 
        }

        const result = await threadService.getById(req.params.id); 
        if (result === null) {
            return res.status(404).json({ message: "Thread no encontrado" });
        }

        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: "Error interno del servidor" });
    }
};

//las que sean de update, se necesitara neceasriamente el id del thread. Y se debe contemplar si no se encuentra

export const updateThread = async (req: Request, res: Response) => {
    try {
        if (!req.params.threadId) {
            return res.status(400).json({ message: "ID de thread requerido" });
        }
        const result = await threadService.updateById(req.params.threadId, req.body);

        if (result === null) {
            return res.status(404).json({ message: "Thread no encontrado" });
        }

        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: "Error interno del servidor" });
    }
};


export const addReply = async (req: Request, res: Response) => {

    try {
        if (!req.params.threadId) {
            return res.status(400).json({ message: "ID de thread requerido" });
        }

        const replyData: ReplyCreateInput = req.body;
        const result = await threadService.addReply(req.params.threadId, replyData);

        if (result === null) {
            return res.status(404).json({ message: "Thread no encontrado" });
        }

        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.json(result);



    } catch (error) {

        res.status(500).json({ error: "Error interno del servidor" });

    }


}

export const addReplyPostman = async (req: Request, res: Response) => {


    try {

        if (!req.body.threadId) {
            return res.status(400).json({ message: "ID de thread requerido" });
        }

        const replyData: ReplyCreateInput = req.body;
        const result = await threadService.addReplyPostman(replyData);

        if (result === null) {
            return res.status(404).json({ message: "Thread no encontrado" });
        }

        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.json(result);

    } catch (error) {
        res.status(500).json({ error: "Error interno del servidor" });

    }




}


export const deleteThread = async (req: Request, res: Response) => {
    try {
        if (!req.params.id) {
            return res.status(400).json({ message: "ID de thread requerido" });
        }

        const thread = await threadModel.findByIdAndDelete(req.params.id).exec();
        
        if (!thread) {
            return res.status(404).json({ message: "Thread no encontrado" });
        }

        res.json(thread);
    } catch (error) {
        res.status(500).json({ error: "Error interno del servidor" });
    }
};
