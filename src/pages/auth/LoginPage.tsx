import AuthCard from "@/components/auth/AuthCard";
import LoginForm from "@/components/auth/LoginForm";

function LoginPage() {
  return (
    <AuthCard
      title="Đăng nhập tài khoản"
      description="Nếu bạn đã có tài khoản, đăng nhập tại đây."
    >
      <LoginForm />
    </AuthCard>
  );
}

export default LoginPage;