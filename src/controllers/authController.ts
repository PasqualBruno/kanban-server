import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import {
  AuthResponseDTO,
  LoginUserDTO,
  RegisterUserDTO,
} from "../dtos/auth.dto";
import User from "../models/User";

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET!, {
    expiresIn: "1d",
  });
};

export const registerUser = async (
  req: Request<{}, {}, RegisterUserDTO>,
  res: Response<AuthResponseDTO | { message: string }>,
): Promise<void> => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      res
        .status(400)
        .json({ message: "O email informado não está disponível" });
      return;
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    if (user) {
      res.status(201).json({
        _id: user._id.toString(),
        name: user.name,
        email: user.email,
        token: generateToken(user._id.toString()),
      });
    }
  } catch (error) {
    console.error(`X Erro ao criar usuário: ${error}`);
    res.status(500).json({ message: "Erro no servidor ao criar o usuário" });
  }
};

export const loginUser = async (
  req: Request<{}, {}, LoginUserDTO>,
  res: Response<AuthResponseDTO | { message: string }>,
) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }).select("+password");

    if (user && (await user.matchPassword(password))) {
      res.status(200).json({
        _id: user._id.toString(),
        name: user.name,
        email: user.email,
        token: generateToken(user._id.toString()),
      });
    } else {
      res.status(401).json({ message: "Usuário ou senha incorretos" });
    }
  } catch (error) {
    console.error(`Erro no servidor ao fazer login: ${error}`);
    res.status(500).json({ message: "Erro no servidor ao fazer login" });
  }
};
