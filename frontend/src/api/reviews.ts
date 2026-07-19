import { api } from "./client";
import type { IReview, ICreateReviewPayload, IApiResponse, IPaginatedResponse } from "@moment-a-event/shared";

export const reviewsApi = {
  getByTeam: (teamId: string, page = 1) =>
    api.get<IApiResponse<IPaginatedResponse<IReview>>>(`/reviews/team/${teamId}`, { params: { page } }),

  create: (data: ICreateReviewPayload) =>
    api.post<IApiResponse<IReview>>("/reviews", data),
};
