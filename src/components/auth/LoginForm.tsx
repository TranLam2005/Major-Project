import { Link } from "react-router-dom";

import AuthField from "./AuthField";
import SocialLogin from "./SocialLogin";

import { ROUTES } from "@/constants/routes";
import AuthButton from "./AuthBotton";

function LoginForm() {
  return (
    <div className="space-y-5">
      <SocialLogin />

      <div className="space-y-4">
        <AuthField
          id="login-email"
          label="Email"
          type="email"
          placeholder="Email"
        />

        <AuthField
          id="login-password"
          label="Mật khẩu"
          type="password"
          placeholder="Mật khẩu"
        />
      </div>

      <AuthButton disabled>
        Đăng nhập
      </AuthButton>

      <div className="space-y-2 text-sm">
        <p>
          Bạn chưa có tài khoản?{" "}

          <Link
            to={ROUTES.AUTH.REGISTER}
            className="text-brand hover:underline"
          >
            Đăng ký tại đây.
          </Link>
        </p>

        <Link
          to={ROUTES.AUTH.FORGOT_PASSWORD}
          className="inline-block text-brand hover:underline"
        >
          Quên mật khẩu?
        </Link>
      </div>
    </div>
  );
}

export default LoginForm;