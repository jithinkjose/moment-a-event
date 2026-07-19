import { QuoteStatus, ServiceCategory } from "./enums";

export interface IQuote {
  _id: string;
  teamId: string;
  teamName: string;
  userId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  category: ServiceCategory;
  eventDate: string;
  eventLocation: string;
  guestCount?: number;
  message: string;
  status: QuoteStatus;
  teamResponse?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ICreateQuotePayload {
  teamId: string;
  eventDate: string;
  eventLocation: string;
  guestCount?: number;
  message: string;
}
