import { api } from "./client";
import type { IApiResponse, IUpgradeSubscriptionPayload } from "@moment-a-event/shared";

export const subscriptionApi = {
  get: () =>
    api.get<IApiResponse<unknown>>("/subscription"),

  upgrade: (data: IUpgradeSubscriptionPayload) =>
    api.post<IApiResponse<unknown>>("/subscription/upgrade", data),
};
