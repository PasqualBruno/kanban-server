import { Response } from "express";
import { CreateBoardDTO } from "../dtos/board.dto";
import { AuthRequest } from "../interfaces/auth.interface";
import Board from "../models/Board";
import { getUserId } from "../utils/auth";
import { runInTransaction } from "../utils/transaction";

export const createBoard = async (req: AuthRequest, res: Response) => {
  const { title } = req.body as CreateBoardDTO;
  try {
    const userId = getUserId(req);

    const board = await Board.create({ title, user: userId });
    res.status(201).json(board);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error ao criar board" });
  }
};

export const getMyBoards = async (req: AuthRequest, res: Response) => {
  try {
    const userId = getUserId(req);

    const boards = await Board.find({ user: userId });
    res.status(200).json(boards);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error ao buscar boards" });
  }
};

export const deleteBoard = async (req: AuthRequest, res: Response) => {
  const { boardId } = req.params;

  try {
    const userId = getUserId(req);

    await runInTransaction(async (session) => {
      const board = await Board.findOneAndDelete(
        { _id: boardId, user: userId },
        { session },
      );

      if (!board) {
        throw new Error("Board não encontrado");
      }

      // await Task.deleteMany({ board: board._id }, { session });
    });

    res.status(200).json({ message: "Board e tarefas deletados com sucesso" });
  } catch (error) {
    if (error instanceof Error) {
      const statusCode = error.message === "Board não encontrado" ? 404 : 500;
      res.status(statusCode).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Erro desconhecido" });
    }
  }
};
