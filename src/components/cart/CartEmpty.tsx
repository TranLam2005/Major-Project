import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

function CartEmpty() {
  return (
    <div className="flex flex-col items-center justify-center gap-6 py-10">
      <ShoppingBag
        size={140}
        strokeWidth={0.8}
        className="text-gray-300"
      />

      <p className="text-base text-gray-500">
        Giỏ hàng của bạn đang trống
      </p>

      <Button
        asChild
        className="
          h-auto
          rounded-[2px]
          bg-brand
          px-[30px]
          py-[15px]
          text-sm
          uppercase
          text-white
          hover:bg-[#09674f]
        "
      >
        <Link
          to={ROUTES.HOME}
          className="hover:!text-white"
        >
          Tiếp tục mua sắm
        </Link>
      </Button>
    </div>
  );
}

export default CartEmpty;