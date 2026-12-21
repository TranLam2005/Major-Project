export const ROUTES = {
  HOME: "/",

  ABOUT: "/gioi-thieu-ve-parfumerie",

  CONTACT: "/lien-he",

  BLOG: "/blog",

  SEARCH: "/search",

  PRODUCT: "/products",

  CART: "/cart",

  CHECKOUT: "/checkout",

  AUTH: {
    LOGIN: "/account/login",
    REGISTER: "/account/register",
    FORGOT_PASSWORD: "/account/forgot-password",
    CHECK_EMAIL: "/account/check-email",
    RESET_PASSWORD: "/account/reset-password",
    CHANGE_PASSWORD: "/account/change-password",
    VERIFY_EMAIL: "/account/verify-email",
    REGISTER_SUCCESS: "/account/register-success",
  },
} as const;