import { api } from "./client";
import type { IAuthResponse, ILoginPayload, IRegisterUserPayload, IApiResponse } from "@moment-a-event/shared";

export const authApi = {
  register: (data: IRegisterUserPayload) =>
    api.post<IApiResponse<IAuthResponse>>("/auth/register", data),

  login: (data: ILoginPayload) =>
    api.post<IApiResponse<IAuthResponse>>("/auth/login", data),
};
