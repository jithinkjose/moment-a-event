import { Response } from "express";
import { IApiResponse } from "@moment-a-event/shared";

export const sendSuccess = <T>(res: Response, data: T, message?: string, status = 200): void => {
  const body: IApiResponse<T> = { success: true, data, message };
  res.status(status).json(body);
};

export const sendError = (res: Response, message: string, status = 400, errors?: Record<string, string>): void => {
  const body: IApiResponse = { success: false, message, errors };
  res.status(status).json(body);
};
