import { api } from "./client";
import type { IPost, ICreatePostPayload, IApiResponse, IPaginatedResponse } from "@moment-a-event/shared";

export const postsApi = {
  getByTeam: (teamId: string, page = 1) =>
    api.get<IApiResponse<IPaginatedResponse<IPost>>>(`/posts/team/${teamId}`, { params: { page } }),

  create: (data: ICreatePostPayload) =>
    api.post<IApiResponse<IPost>>("/posts", data),

  delete: (postId: string) =>
    api.delete<IApiResponse<null>>(`/posts/${postId}`),
};
