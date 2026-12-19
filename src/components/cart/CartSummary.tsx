import { Link } from "react-router-dom";
import { ArrowLeft, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import ConfirmDialog from "@/components/common/ConfirmDialog";

import {
  useCartStore,
  selectCartTotal,
} from "@/stores/useCartStore";

import { formatCurrency } from "@/lib/formatCurrency";
import { ROUTES } from "@/constants/routes";

function CartSummary() {
  const total = useCartStore(selectCartTotal);

  const clearCart = useCartStore(
    (state) => state.clearCart
  );

  const handleClearCart = () => {
    clearCart();

    toast.success("Đã xóa toàn bộ giỏ hàng");
  };

  return (
    <div className="mt-6 flex flex-col justify-between gap-8 md:flex-row">
      {/* Thao tác giỏ hàng */}
      <div className="flex flex-wrap items-start gap-3">
        <Button
          asChild
          variant="outline"
          className="h-11 rounded-[3px]"
        >
          <Link to={ROUTES.HOME}>
            <ArrowLeft size={16} />
            Tiếp tục mua sắm
          </Link>
        </Button>

        <ConfirmDialog
          title="Xóa toàn bộ giỏ hàng"
          description="Bạn có chắc chắn muốn xóa tất cả sản phẩm khỏi giỏ hàng?"
          confirmText="Xóa tất cả"
          onConfirm={handleClearCart}
          trigger={
            <Button
              variant="outline"
              className="h-11 rounded-[3px] text-red-500 hover:text-red-600"
            >
              <Trash2 size={16} />
              Xóa giỏ hàng
            </Button>
          }
        />
      </div>

      {/* Thông tin thanh toán */}
      <div className="w-full space-y-4 md:max-w-[380px]">
        <div className="flex items-center justify-between">
          <span className="text-sm">Tạm tính</span>

          <span className="font-medium">
            {formatCurrency(total)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm">Phí vận chuyển</span>

          <span className="text-right text-sm text-gray-500">
            Tính khi thanh toán
          </span>
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <span className="text-base font-semibold">
            Tổng tiền
          </span>

          <span className="text-xl font-bold text-brand">
            {formatCurrency(total)}
          </span>
        </div>

        <Button
          type="button"
          onClick={() =>
            toast.info("Trang thanh toán đang được phát triển")
          }
          className="
            h-12
            w-full
            rounded-[3px]
            bg-brand
            text-sm
            font-semibold
            uppercase
            text-white
            hover:bg-[#09674f]
          "
        >
          Tiến hành thanh toán
        </Button>
      </div>
    </div>
  );
}

export default CartSummary;