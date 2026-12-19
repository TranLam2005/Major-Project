import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

import {
  useCartStore,
  selectCartCount,
} from "@/stores/useCartStore";

import { ROUTES } from "@/constants/routes";

function CartIcon() {
  const totalQuantity = useCartStore(selectCartCount);

  return (
    <Link
      to={ROUTES.CART}
      aria-label={`Giỏ hàng có ${totalQuantity} sản phẩm`}
      className="relative mr-2 text-white hover:!text-white"
    >
      <ShoppingCart size={27} />

      <span
        className="
          absolute
          -right-2
          -top-2
          flex
          h-[18px]
          min-w-[18px]
          items-center
          justify-center
          rounded-full
          bg-red-600
          px-1
          text-[11px]
          font-medium
          text-white
        "
      >
        {totalQuantity > 99 ? "99+" : totalQuantity}
      </span>
    </Link>
  );
}

export default CartIcon;