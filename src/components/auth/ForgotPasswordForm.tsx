import { Link } from "react-router-dom";

import AuthField from "./AuthField";

import { ROUTES } from "@/constants/routes";
import AuthButton from "./AuthBotton";

function ForgotPasswordForm() {
  return (
    <div className="space-y-5">
      <AuthField
        id="forgot-email"
        label="Email"
        type="email"
        placeholder="Email"
      />

      <AuthButton disabled>
        Lấy lại mật khẩu
      </AuthButton>

      <p className="text-sm text-gray-600">
        Quay lại{" "}

        <Link
          to={ROUTES.AUTH.LOGIN}
          className="text-brand hover:underline"
        >
          tại đây.
        </Link>
      </p>
    </div>
  );
}

export default ForgotPasswordForm;