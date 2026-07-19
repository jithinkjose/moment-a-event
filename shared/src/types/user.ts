import { UserRole } from "./enums";

export interface IUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface IAuthTokenPayload {
  userId: string;
  role: UserRole;
}

export interface IRegisterUserPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

export interface ILoginPayload {
  email: string;
  password: string;
}

export interface IAuthResponse {
  token: string;
  user: IUser;
}
