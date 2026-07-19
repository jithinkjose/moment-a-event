import mongoose, { Document, Schema } from "mongoose";

export interface IPostDocument extends Document {
  teamId: mongoose.Types.ObjectId;
  content: string;
  media: Array<{ url: string; type: "image" | "video" }>;
  likes: number;
  isPublished: boolean;
}

const PostSchema = new Schema<IPostDocument>(
  {
    teamId: { type: Schema.Types.ObjectId, ref: "Team", required: true },
    content: { type: String, required: true, maxlength: 2000 },
    media: [
      {
        url: { type: String, required: true },
        type: { type: String, enum: ["image", "video"], required: true },
      },
    ],
    likes: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

PostSchema.index({ teamId: 1, createdAt: -1 });

export const Post = mongoose.model<IPostDocument>("Post", PostSchema);
