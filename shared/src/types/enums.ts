export enum ServiceCategory {
  EVENT_MANAGEMENT = "event_management",
  STAGE_DECORATION = "stage_decoration",
  FOOD_CATERING = "food_catering",
  PHOTOGRAPHY = "photography",
  AUDITORIUM = "auditorium",
  ENTERTAINMENT = "entertainment",
}

export enum SubscriptionPlan {
  BASIC = "basic",
  ADVANCED = "advanced",
  PREMIUM = "premium",
}

export enum SubscriptionBillingCycle {
  MONTHLY = "monthly",
  YEARLY = "yearly",
}

export enum SubscriptionStatus {
  ACTIVE = "active",
  EXPIRED = "expired",
  CANCELLED = "cancelled",
  TRIAL = "trial",
}

export enum QuoteStatus {
  PENDING = "pending",
  RESPONDED = "responded",
  ACCEPTED = "accepted",
  DECLINED = "declined",
}

export enum UserRole {
  USER = "user",
  TEAM_OWNER = "team_owner",
  ADMIN = "admin",
}
