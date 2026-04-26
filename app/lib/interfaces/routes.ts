export interface Routes {
  AUTH: {
    LOGIN: string;
    SIGNUP: string;
    FORGOT_PASSWORD: string;
    RESET_PASSWORD: string;
    VERIFY_EMAIL: string;
  };
  SELLER_ONBOARDING: {
    INTRO: string;
    ID_UPLOAD: string;
    FACE_SCAN: string;
    STORE_PROFILE: string;
  };
  ADMIN: {
    DASHBOARD: string;
    LOGS: string;
    MODERATION: string;
    PROFILE: string;
    USERS: string;
    VERIFICATION: string;
  };
  SELLER_DASHBOARD: {
    CREATE_LISTING: string;
    MANAGE_LISTING: string;
  };

  USER: {
    PROFILE: string;
  };

  PRODUCT: {
    SAVED: string;
  };
}
