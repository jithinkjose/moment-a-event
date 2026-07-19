import { api } from "./client";
import type { ITeam, IRegisterTeamPayload, ISearchTeamsQuery, IPaginatedResponse, IApiResponse } from "@moment-a-event/shared";

export const teamsApi = {
  search: (params: ISearchTeamsQuery) =>
    api.get<IApiResponse<IPaginatedResponse<ITeam>>>("/teams/search", { params }),

  getBySlug: (slug: string) =>
    api.get<IApiResponse<ITeam>>(`/teams/${slug}`),

  getMyTeam: () =>
    api.get<IApiResponse<ITeam>>("/teams/me"),

  register: (data: IRegisterTeamPayload) =>
    api.post<IApiResponse<ITeam>>("/teams", data),

  update: (data: Partial<IRegisterTeamPayload>) =>
    api.patch<IApiResponse<ITeam>>("/teams/me", data),
};
