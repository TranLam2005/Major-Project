import { MailCheck } from "lucide-react";

import AuthResult from "@/components/auth/AuthResult";
import { ROUTES } from "@/constants/routes";

function CheckEmailPage() {
  return (
    <AuthResult
      icon={MailCheck}
      title="Kiểm tra email"
      description="Nếu địa chỉ email được đăng ký, bạn sẽ nhận được hướng dẫn đặt lại mật khẩu. Vui lòng kiểm tra cả thư mục thư rác."
      buttonText="Quay lại đăng nhập"
      redirectTo={ROUTES.AUTH.LOGIN}
    />
  );
}

export default CheckEmailPage;