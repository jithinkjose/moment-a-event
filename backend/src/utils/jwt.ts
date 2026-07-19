import jwt from "jsonwebtoken";
import { IAuthTokenPayload } from "@moment-a-event/shared";

export const signToken = (payload: IAuthTokenPayload): string =>
  jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  } as jwt.SignOptions);
