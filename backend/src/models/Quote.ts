import mongoose, { Document, Schema } from "mongoose";
import { QuoteStatus, ServiceCategory } from "@moment-a-event/shared";

export interface IQuoteDocument extends Document {
  teamId: mongoose.Types.ObjectId;
  teamName: string;
  userId: mongoose.Types.ObjectId;
  userName: string;
  userPhone: string;
  userEmail: string;
  category: ServiceCategory;
  eventDate: Date;
  eventLocation: string;
  guestCount?: number;
  message: string;
  status: QuoteStatus;
  teamResponse?: string;
}

const QuoteSchema = new Schema<IQuoteDocument>(
  {
    teamId: { type: Schema.Types.ObjectId, ref: "Team", required: true },
    teamName: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, required: true },
    userPhone: { type: String, required: true },
    userEmail: { type: String, required: true },
    category: { type: String, enum: Object.values(ServiceCategory), required: true },
    eventDate: { type: Date, required: true },
    eventLocation: { type: String, required: true },
    guestCount: { type: Number },
    message: { type: String, required: true, maxlength: 1000 },
    status: { type: String, enum: Object.values(QuoteStatus), default: QuoteStatus.PENDING },
    teamResponse: { type: String, maxlength: 1000 },
  },
  { timestamps: true }
);

QuoteSchema.index({ teamId: 1, status: 1 });
QuoteSchema.index({ userId: 1, createdAt: -1 });

export const Quote = mongoose.model<IQuoteDocument>("Quote", QuoteSchema);
