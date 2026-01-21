import { Router } from "express";
import {
  createBoard,
  deleteBoard,
  getMyBoards,
} from "../controllers/boardController";

const router = Router();

router.post("/create", createBoard);
router.get("/boards", getMyBoards);
router.delete("/delete/:boardId", deleteBoard);
