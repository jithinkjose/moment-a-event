export interface IPostMedia {
  url: string;
  type: "image" | "video";
}

export interface IPost {
  _id: string;
  teamId: string;
  content: string;
  media: IPostMedia[];
  likes: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ICreatePostPayload {
  content: string;
  media?: IPostMedia[];
}
