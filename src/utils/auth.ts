import { AuthRequest } from "../interfaces/auth.interface";

export const getUserId = (req: AuthRequest): string => {
  const user = req.user;

  if (!user || !user?._id) {
    throw new Error("Usuário não autenticado");
  }

  return user._id.toString();
};
