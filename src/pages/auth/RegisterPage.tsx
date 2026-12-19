import AuthCard from "@/components/auth/AuthCard";
import RegisterForm from "@/components/auth/RegisterForm";

function RegisterPage() {
  return (
    <AuthCard title="Đăng ký tài khoản">
      <RegisterForm />
    </AuthCard>
  );
}

export default RegisterPage;