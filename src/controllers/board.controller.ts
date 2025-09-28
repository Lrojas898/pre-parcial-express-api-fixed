import { Request, Response } from "express";
import { boardService } from "../services/board.service";
import { BoardCreateInput, BoardUpdateInput } from "../interfaces/board.types";

export const createBoard = async (req: Request, res: Response) => {


    try {

        const boardData: BoardCreateInput = req.body;
        const result = await boardService.create(boardData);

        //Dependera de el tipo de respuesta dada en el service

        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.status(201).json(result);

    } catch (error) {

        res.status(500).json({ error: "Error interno del servidor" });

    }

}


export const getAllBoards = async(req:Request, res:Response) =>{

    try {

    const boards = await boardService.getAll();
    res.json(boards);

        
    } catch (error) {

        res.status(500).json({ error: "Error interno del servidor" });
        
    }
   
}

// controllers/board.controller.ts
export const getBoardById = async (req: Request, res: Response) => {
    try {
        if (!req.params.id) { // ← aquí era el error
            return res.status(400).json({ message: "ID de board requerido" });
        }

        const result = await boardService.getById(req.params.id); // ← y aquí

        if (result === null) {
            return res.status(404).json({ message: "Board no encontrado" });
        }

        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: "Error interno del servidor" });
    }
};

//observese que generalmente se llama primero a el metodo de service, y despues se validan los errores

export const updateBoard = async(req: Request, res: Response) => {

    try {

        if (!req.params.id) {
            return res.status(400).json({ message: "ID de board requerido" });
        }


        const result = await boardService.updateById(req.params.id, req.body);

        if (result === null) {
            return res.status(404).json({ message: "Board no encontrado" });
        }

        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.json(result);
        
    } catch (error) {

        res.status(500).json({ error: "Error interno del servidor" });   
    }




}

export const deleteBoard = async (req: Request, res: Response) => {
    try {

         if (!req.params.id) {
            return res.status(400).json({ message: "ID de board requerido" });
        }


        const result = await boardService.deleteById(req.params.id);

        if (result === null) {
            return res.status(404).json({ message: "Board no encontrado" });
        }

        if (result && typeof result === 'object' && 'message' in result) {
            return res.status(400).json(result);
        }

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: "Error interno del servidor" });
    }
};