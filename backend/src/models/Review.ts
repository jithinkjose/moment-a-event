import mongoose, { Document, Schema } from "mongoose";

export interface IReviewDocument extends Document {
  teamId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  isVerified: boolean;
}

const ReviewSchema = new Schema<IReviewDocument>(
  {
    teamId: { type: Schema.Types.ObjectId, ref: "Team", required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, required: true },
    userAvatar: { type: String },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, maxlength: 1000 },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// One review per user per team
ReviewSchema.index({ teamId: 1, userId: 1 }, { unique: true });

export const Review = mongoose.model<IReviewDocument>("Review", ReviewSchema);
