import { Routes } from "./interfaces/routes";

export const ROUTES: Routes = {
  AUTH: {
    LOGIN: "/auth/login",
    SIGNUP: "/auth/signup",
    FORGOT_PASSWORD: "/auth/forgot-password",
    RESET_PASSWORD: "/auth/reset-password",
    VERIFY_EMAIL: "/auth/verify-email",
  },
  SELLER_ONBOARDING: {
    INTRO: "/seller-onboarding/intro",
    ID_UPLOAD: "/seller-onboarding/id-upload",
    FACE_SCAN: "/seller-onboarding/face-scan",
    STORE_PROFILE: "/seller-onboarding/store-profile",
  },
  SELLER_DASHBOARD: {
    MANAGE_LISTING: "/seller-dashboard/manage-listing",
    CREATE_LISTING: "/seller-dashboard/create-listing",
  },
  USER: {
    PROFILE: "/user/profile",
  },
  PRODUCT: {
    SAVED: "/product/saved",
  },
  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    LOGS: "/admin/logs",
    MODERATION: "/admin/moderation",
    PROFILE: "/admin/profile",
    USERS: "/admin/users",
    VERIFICATION: "/admin/verification",
  },
};
