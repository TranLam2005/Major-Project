import { Link } from "react-router-dom";

import AuthField from "./AuthField";

import { ROUTES } from "@/constants/routes";
import AuthButton from "./AuthBotton";

interface PasswordFormProps {
  mode: "reset" | "change";
}

function PasswordForm({ mode }: PasswordFormProps) {
  const isChangePassword = mode === "change";

  return (
    <div className="space-y-4">
      {isChangePassword && (
        <AuthField
          id="current-password"
          label="Mật khẩu hiện tại"
          type="password"
          placeholder="Mật khẩu hiện tại"
        />
      )}

      <AuthField
        id="new-password"
        label="Mật khẩu mới"
        type="password"
        placeholder="Mật khẩu mới"
      />

      <AuthField
        id="confirm-password"
        label="Xác nhận mật khẩu mới"
        type="password"
        placeholder="Nhập lại mật khẩu mới"
      />

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <AuthButton disabled>
          {isChangePassword
            ? "Đổi mật khẩu"
            : "Đặt lại mật khẩu"}
        </AuthButton>

        <Link
          to={ROUTES.AUTH.LOGIN}
          className="text-sm text-brand hover:underline"
        >
          Quay lại
        </Link>
      </div>
    </div>
  );
}

export default PasswordForm;