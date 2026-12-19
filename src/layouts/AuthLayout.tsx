import { Outlet, useLocation } from "react-router-dom";

import { ROUTES } from "@/constants/routes";
import AppBreadcrumb from "@/components/common/AppBreadcrumb";

const breadcrumbTitles: Record<string, string> = {
  [ROUTES.AUTH.LOGIN]: "Đăng nhập tài khoản",
  [ROUTES.AUTH.REGISTER]: "Đăng ký tài khoản",
  [ROUTES.AUTH.FORGOT_PASSWORD]: "Quên mật khẩu",
  [ROUTES.AUTH.CHECK_EMAIL]: "Kiểm tra email",
  [ROUTES.AUTH.RESET_PASSWORD]: "Đặt lại mật khẩu",
  [ROUTES.AUTH.CHANGE_PASSWORD]: "Đổi mật khẩu",
  [ROUTES.AUTH.VERIFY_EMAIL]: "Xác thực email",
  [ROUTES.AUTH.REGISTER_SUCCESS]: "Đăng ký thành công",
};

function AuthLayout() {
  const { pathname } = useLocation();

  const title = breadcrumbTitles[pathname] ?? "Tài khoản";

  return (
    <>
      <AppBreadcrumb items={[{ label: title }]} />

      <div className="wrap">
        <div className="flex justify-center">
          <div className="my-5 w-full max-w-[555px] md:my-10">
            <p className="mb-3 text-center text-xs text-muted-foreground">
              Giao diện thử nghiệm · Dữ liệu minh họa
            </p>

            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default AuthLayout;