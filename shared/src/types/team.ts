import { ServiceCategory, SubscriptionPlan, SubscriptionStatus } from "./enums";

export interface ITeamMedia {
  url: string;
  type: "image" | "video";
  caption?: string;
  uploadedAt: string;
}

export interface ITeamSubscription {
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  startDate: string;
  endDate: string;
  billingCycle: "monthly" | "yearly";
}

export interface ITeam {
  _id: string;
  ownerId: string;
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
  media: ITeamMedia[];
  tags: string[];
  rating: number;
  reviewCount: number;
  subscription: ITeamSubscription;
  isVerified: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IRegisterTeamPayload {
  name: string;
  category: ServiceCategory;
  tagline?: string;
  description: string;
  phone: string;
  email: string;
  website?: string;
  location: {
    city: string;
    state: string;
    country: string;
  };
  tags?: string[];
}
