import { NextFunction, Response } from "express";
import jwt from "jsonwebtoken";
import { AuthRequest, TokenPayload } from "../interfaces/auth.interface";
import User from "../models/User";

export const protect = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET!,
      ) as TokenPayload;
      req.user = await User.findById(decoded.id).select("-password");
      next();
    } catch (error) {
      res.status(401).json({ message: "Usuário não autorizado" });
    }
  }

  if (!token) {
    res.status(401).json({ message: "Usuário não autorizado" });
  }
};
