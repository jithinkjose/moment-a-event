import mongoose, { Document, Schema } from "mongoose";
import { ServiceCategory, SubscriptionPlan, SubscriptionStatus } from "@moment-a-event/shared";

export interface ITeamDocument extends Document {
  ownerId: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  category: ServiceCategory;
  tagline?: string;
  description: string;
  coverImage?: string;
  logo?: string;
  phone: string;
  email: string;
  website?: string;
  location: {
    city: string;
    state: string;
    country: string;
    coordinates?: [number, number];
  };
  media: Array<{ url: string; type: "image" | "video"; caption?: string; uploadedAt: Date }>;
  tags: string[];
  rating: number;
  reviewCount: number;
  subscription: {
    plan: SubscriptionPlan;
    status: SubscriptionStatus;
    startDate: Date;
    endDate: Date;
    billingCycle: "monthly" | "yearly";
  };
  isVerified: boolean;
  isActive: boolean;
}

const TeamSchema = new Schema<ITeamDocument>(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: { type: String, enum: Object.values(ServiceCategory), required: true },
    tagline: { type: String, trim: true, maxlength: 120 },
    description: { type: String, required: true, maxlength: 2000 },
    coverImage: { type: String },
    logo: { type: String },
    phone: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    website: { type: String },
    location: {
      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, required: true },
      coordinates: { type: [Number], index: "2dsphere" },
    },
    media: [
      {
        url: { type: String, required: true },
        type: { type: String, enum: ["image", "video"], required: true },
        caption: { type: String },
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    tags: [{ type: String, trim: true, lowercase: true }],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    subscription: {
      plan: { type: String, enum: Object.values(SubscriptionPlan), default: SubscriptionPlan.BASIC },
      status: { type: String, enum: Object.values(SubscriptionStatus), default: SubscriptionStatus.TRIAL },
      startDate: { type: Date, default: Date.now },
      endDate: { type: Date, default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) },
      billingCycle: { type: String, enum: ["monthly", "yearly"], default: "monthly" },
    },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

TeamSchema.index({ name: "text", description: "text", tags: "text" });
TeamSchema.index({ category: 1, "location.city": 1, "subscription.plan": 1, rating: -1 });

export const Team = mongoose.model<ITeamDocument>("Team", TeamSchema);
