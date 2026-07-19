import { api } from "./client";
import type { IApiResponse } from "@moment-a-event/shared";

export const mediaApi = {
  upload: (file: File) => {
    const form = new FormData();
    form.append("file", file);
    return api.post<IApiResponse<{ url: string; type: string }>>("/media", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },

  delete: (mediaIndex: number) =>
    api.delete<IApiResponse<null>>(`/media/${mediaIndex}`),
};
