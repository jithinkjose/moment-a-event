export interface IApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string>;
}

export interface IPaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ISearchTeamsQuery {
  category?: string;
  city?: string;
  state?: string;
  query?: string;
  minRating?: number;
  plan?: string;
  page?: number;
  limit?: number;
  sortBy?: "rating" | "newest" | "featured";
}
