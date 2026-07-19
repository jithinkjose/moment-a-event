import { SubscriptionBillingCycle, SubscriptionPlan } from "./enums";

export interface ISubscriptionPlanDetails {
  plan: SubscriptionPlan;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  maxPhotos: number;
  maxPosts: number;
  phoneNumberVisible: boolean;
  featuredInSearch: boolean;
  analyticsAccess: boolean;
  prioritySupport: boolean;
}

export const SUBSCRIPTION_PLANS: Record<SubscriptionPlan, ISubscriptionPlanDetails> = {
  [SubscriptionPlan.BASIC]: {
    plan: SubscriptionPlan.BASIC,
    monthlyPrice: 9.99,
    yearlyPrice: 99.99,
    features: [
      "Team profile page",
      "Up to 10 photos",
      "Up to 5 posts/month",
      "Receive quote requests",
      "Basic search listing",
    ],
    maxPhotos: 10,
    maxPosts: 5,
    phoneNumberVisible: false,
    featuredInSearch: false,
    analyticsAccess: false,
    prioritySupport: false,
  },
  [SubscriptionPlan.ADVANCED]: {
    plan: SubscriptionPlan.ADVANCED,
    monthlyPrice: 29.99,
    yearlyPrice: 299.99,
    features: [
      "Everything in Basic",
      "Up to 50 photos",
      "Unlimited posts",
      "Phone number visible on profile",
      "Featured in search results",
      "Basic analytics",
    ],
    maxPhotos: 50,
    maxPosts: -1,
    phoneNumberVisible: true,
    featuredInSearch: true,
    analyticsAccess: true,
    prioritySupport: false,
  },
  [SubscriptionPlan.PREMIUM]: {
    plan: SubscriptionPlan.PREMIUM,
    monthlyPrice: 59.99,
    yearlyPrice: 599.99,
    features: [
      "Everything in Advanced",
      "Unlimited photos & videos",
      "Top placement in search",
      "Full analytics dashboard",
      "Priority customer support",
      "Verified badge",
    ],
    maxPhotos: -1,
    maxPosts: -1,
    phoneNumberVisible: true,
    featuredInSearch: true,
    analyticsAccess: true,
    prioritySupport: true,
  },
};

export interface IUpgradeSubscriptionPayload {
  plan: SubscriptionPlan;
  billingCycle: SubscriptionBillingCycle;
}
