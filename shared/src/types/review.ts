export interface IReview {
  _id: string;
  teamId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ICreateReviewPayload {
  teamId: string;
  rating: number;
  comment: string;
}
