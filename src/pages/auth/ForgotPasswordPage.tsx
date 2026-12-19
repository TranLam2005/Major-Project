import AuthCard from "@/components/auth/AuthCard";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Đặt lại mật khẩu"
      description="Nhập địa chỉ email để nhận hướng dẫn lấy lại mật khẩu."
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}

export default ForgotPasswordPage;