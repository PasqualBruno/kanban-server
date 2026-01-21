import { Request } from "express";
import { IUser } from "../models/User";

export interface TokenPayload {
  id: string;
  iat: number;
  exp: number;
}

export interface AuthRequest extends Request {
  user?: IUser;
}
