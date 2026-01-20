export interface RegisterUserDTO {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponseDTO {
  _id: string;
  name: string;
  email: string;
  token: string;
}

export interface LoginUserDTO {
  email: string;
  password: string;
}
