import AuthCard from "@/components/auth/AuthCard";
import PasswordForm from "@/components/auth/PasswordForm";

function ChangePasswordPage() {
  return (
    <AuthCard
      title="Đổi mật khẩu"
      description="Cập nhật mật khẩu cho tài khoản của bạn."
    >
      <PasswordForm mode="change" />
    </AuthCard>
  );
}

export default ChangePasswordPage;