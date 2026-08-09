export type BusinessType =
  | "SOLE_PROPRIETORSHIP"
  | "PARTNERSHIP"
  | "LIMITED_COMPANY"
  | "CORPORATION"
  | "OTHER";

export interface UpdateProfileRequest {
  name?: string;
  phoneNumber?: string;
  country?: string;
  companyName?: string;
  businessType?: BusinessType;
  vatUid?: string;
  newPassword?: string;
  file?: File;
}
export interface UserProfileResponse {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  country: string;
  companyName: string;
  businessType: BusinessType;
  vatUid: string;
  imageKey: string | null;
  status: string;
  role: string;

  notificationTaskStatusUpdates: boolean;
  notificationCreditBalanceAlerts: boolean;
  notificationDisputeReviewNotifications: boolean;
  notificationSystemAnnouncements: boolean;

  registrationTime: string;
  lastPasswordChangeTime: string;
  image: string | null;
}