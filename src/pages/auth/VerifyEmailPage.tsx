import { Mail } from "lucide-react";

import AuthResult from "@/components/auth/AuthResult";
import { ROUTES } from "@/constants/routes";

function VerifyEmailPage() {
  return (
    <AuthResult
      icon={Mail}
      title="Xác thực email"
      description="Vui lòng kiểm tra hộp thư và làm theo hướng dẫn để hoàn tất xác thực tài khoản."
      buttonText="Quay lại đăng nhập"
      redirectTo={ROUTES.AUTH.LOGIN}
    />
  );
}

export default VerifyEmailPage;