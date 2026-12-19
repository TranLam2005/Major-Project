import { CircleCheck } from "lucide-react";

import AuthResult from "@/components/auth/AuthResult";
import { ROUTES } from "@/constants/routes";

function RegisterSuccessPage() {
  return (
    <AuthResult
      icon={CircleCheck}
      title="Đăng ký thành công"
      description="Tài khoản đã được tạo thành công. Bạn có thể đăng nhập để tiếp tục mua sắm."
      buttonText="Đăng nhập ngay"
      redirectTo={ROUTES.AUTH.LOGIN}
    />
  );
}

export default RegisterSuccessPage;