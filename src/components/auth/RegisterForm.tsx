import { Link } from "react-router-dom";

import AuthField from "./AuthField";

import { ROUTES } from "@/constants/routes";
import AuthButton from "./AuthBotton";
import SocialLogin from "./SocialLogin";

function RegisterForm() {
  return (
    <div className="space-y-5">
      <SocialLogin />

      <div className="space-y-4">
        <AuthField
          id="lastName"
          label="Họ"
        />

        <AuthField
          id="firstName"
          label="Tên"
        />

        <AuthField
          id="register-email"
          label="Email"
          type="email"
        />

        <AuthField
          id="register-password"
          label="Mật khẩu"
          type="password"
        />
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <AuthButton disabled>
          Đăng ký
        </AuthButton>

        <Link
          to={ROUTES.AUTH.LOGIN}
          className="text-sm text-brand underline hover:text-emerald-700"
        >
          Đăng nhập
        </Link>
      </div>
    </div>
  );
}

export default RegisterForm;