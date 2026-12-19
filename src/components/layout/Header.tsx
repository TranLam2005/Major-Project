import { useState } from "react";
import { Menu, ShoppingCart, UserRound, X } from "lucide-react";
import { logo, shop } from "@/data";
import { Link } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import Navigation from "./Navigation";
import SearchBar from "@/components/search/SearchBar";

export default function Header() {
  const [visible, toggle] = useState(false);
  return (
    <header className="relative z-30 bg-brand text-white">
      <div className="wrap grid grid-cols-[1fr_auto_1fr] lg:grid-cols-3 items-center h-[94px] pb-1 lg:h-[82px] lg:pb-0">
        <button
          className="lg:hidden"
          onClick={() => toggle(!visible)}
          aria-label="Danh mục"
          aria-expanded={visible}
        >
          {visible ? <X /> : <Menu />}
        </button>
        <div className="order-last col-span-3 lg:order-first lg:col-span-1">
          <SearchBar />
        </div>
        <a href="./">
          <img
            src={logo}
            alt="Parfumerie.vn"
            className="mx-auto h-10 lg:h-[50px]"
          />
        </a>
        <div className="flex justify-end items-center gap-6">
          <div className="hidden lg:flex items-center gap-2">
            <UserRound size={30} strokeWidth={1.4} />
            <div className="text-[13px] text-white">
              <p>Xin chào, Khách</p>

              <div className="flex items-center gap-1">
                <Link
                  to={ROUTES.AUTH.LOGIN}
                  className="hover:!text-yellow-200"
                >
                  Đăng nhập
                </Link>

                <span>hoặc</span>

                <Link
                  to={ROUTES.AUTH.REGISTER}
                  className="hover:!text-yellow-200"
                >
                  Đăng ký
                </Link>
              </div>
            </div>
          </div>
          <a
            className="relative mr-2 hover:!text-white"
            href={ROUTES.CART}
            aria-label="Giỏ hàng"
          >
            <ShoppingCart size={27} />
            <span className="absolute -top-2 -right-2 rounded-full bg-red-600 text-white size-4 text-[11px] grid place-content-center">
              0
            </span>
          </a>
        </div>
      </div>
      <Navigation visible={visible} />
    </header>
  );
}
