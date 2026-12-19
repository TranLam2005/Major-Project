import AuthCard from "@/components/auth/AuthCard";
import PasswordForm from "@/components/auth/PasswordForm";

function ResetPasswordPage() {
  return (
    <AuthCard
      title="Đặt lại mật khẩu"
      description="Nhập mật khẩu mới cho tài khoản của bạn."
    >
      <PasswordForm mode="reset" />
    </AuthCard>
  );
}

export default ResetPasswordPage;