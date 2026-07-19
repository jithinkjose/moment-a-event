import { Request, Response } from "express";
import { User } from "../models/User";
import { signToken } from "../utils/jwt";
import { sendSuccess, sendError } from "../utils/apiResponse";
import { UserRole } from "@moment-a-event/shared";

export const register = async (req: Request, res: Response): Promise<void> => {
  const { name, email, password, phone } = req.body;
  const existing = await User.findOne({ email });
  if (existing) { sendError(res, "Email already registered"); return; }

  const user = await User.create({ name, email, passwordHash: password, phone, role: UserRole.USER });
  const token = signToken({ userId: user.id, role: user.role });
  sendSuccess(res, { token, user: { _id: user.id, name: user.name, email: user.email, role: user.role } }, "Registered successfully", 201);
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    sendError(res, "Invalid email or password", 401);
    return;
  }
  const token = signToken({ userId: user.id, role: user.role });
  sendSuccess(res, { token, user: { _id: user.id, name: user.name, email: user.email, role: user.role } });
};
