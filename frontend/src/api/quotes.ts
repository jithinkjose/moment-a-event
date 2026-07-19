import { api } from "./client";
import type { IQuote, ICreateQuotePayload, IApiResponse } from "@moment-a-event/shared";

export const quotesApi = {
  create: (data: ICreateQuotePayload) =>
    api.post<IApiResponse<IQuote>>("/quotes", data),

  getMyQuotes: () =>
    api.get<IApiResponse<IQuote[]>>("/quotes/my"),

  getTeamQuotes: (status?: string) =>
    api.get<IApiResponse<IQuote[]>>("/quotes/team", { params: { status } }),

  respond: (quoteId: string, response: string) =>
    api.patch<IApiResponse<IQuote>>(`/quotes/${quoteId}/respond`, { response }),
};
