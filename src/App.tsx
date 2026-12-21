import { Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "@/layouts/MainLayout";
import AuthLayout from "@/layouts/AuthLayout";

// Home
import HomePage from "@/pages/HomePage";

// Auth
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/auth/ResetPasswordPage";
import ChangePasswordPage from "@/pages/auth/ChangePasswordPage";
import CheckEmailPage from "@/pages/auth/CheckEmailPage";
import VerifyEmailPage from "@/pages/auth/VerifyEmailPage";
import RegisterSuccessPage from "@/pages/auth/RegisterSuccessPage";

import CartPage from "@/pages/cart/CartPage";

import SearchPage from "@/pages/search/SearchPage";

import ProductDetailPage from "@/pages/product/ProductDetailPage";

import AboutPage from "./pages/about/AboutPage";

import ContactPage from "./pages/contact/ContactPage";

import BlogPage from "./pages/blog/BlogPage";

import { ROUTES } from "@/constants/routes";
import BlogLayout from "./layouts/BlogLayout";
import BlogDetailPage from "./pages/blog/BlogDetailPage";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Home */}

          <Route
            path={ROUTES.HOME}
            element={<HomePage />}
          />

        <Route
          path={ROUTES.CONTACT}
          element={<ContactPage />}
        />

        <Route
          path={`${ROUTES.PRODUCT}/:slug`}
          element={<ProductDetailPage />}
        />

        <Route
          path={ROUTES.ABOUT}
          element={<AboutPage />}
        />

        <Route
          path={ROUTES.SEARCH}
          element={<SearchPage />}
        />

        <Route
          path={ROUTES.CART}
          element={<CartPage />}
        />

        {/* Authentication */}

        <Route element={<AuthLayout />}>
          <Route
            path={ROUTES.AUTH.LOGIN}
            element={<LoginPage />}
          />

          <Route
            path={ROUTES.AUTH.REGISTER}
            element={<RegisterPage />}
          />

          <Route
            path={ROUTES.AUTH.FORGOT_PASSWORD}
            element={<ForgotPasswordPage />}
          />

          <Route
            path={ROUTES.AUTH.CHECK_EMAIL}
            element={<CheckEmailPage />}
          />

          <Route
            path={ROUTES.AUTH.RESET_PASSWORD}
            element={<ResetPasswordPage />}
          />

          <Route
            path={ROUTES.AUTH.CHANGE_PASSWORD}
            element={<ChangePasswordPage />}
          />

          <Route
            path={ROUTES.AUTH.VERIFY_EMAIL}
            element={<VerifyEmailPage />}
          />

          <Route
            path={ROUTES.AUTH.REGISTER_SUCCESS}
            element={<RegisterSuccessPage />}
          />
        </Route>

        <Route
          path={ROUTES.BLOG}
          element={<BlogLayout />}
        >
          <Route
            index
            element={<BlogPage />}
          />

          <Route
            path=":slug"
            element={<BlogDetailPage />}
          />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;