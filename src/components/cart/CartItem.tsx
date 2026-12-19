import { Trash2 } from "lucide-react";
import { toast } from "sonner";

import {
  TableCell,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

import QuantitySelector from "@/components/common/QuantitySelector";
import ConfirmDialog from "@/components/common/ConfirmDialog";

import { useCartStore } from "@/stores/useCartStore";

import type { CartItemType } from "@/types/cart";
import { formatCurrency } from "@/lib/formatCurrency";

interface CartItemProps {
  item: CartItemType;
}

function CartItem({ item }: CartItemProps) {
  const removeItem = useCartStore(
    (state) => state.removeItem
  );

  const updateQuantity = useCartStore(
    (state) => state.updateQuantity
  );

  const handleRemove = () => {
    removeItem(item.id, item.volume);

    toast.success("Đã xóa sản phẩm khỏi giỏ hàng");
  };

  return (
    <TableRow className="hover:bg-transparent">
      {/* Thông tin sản phẩm */}
      <TableCell className="py-5 whitespace-normal">
        <div className="flex items-center gap-4">
          <img
            src={item.image}
            alt={item.name}
            className="size-24 shrink-0 object-contain"
          />

          <div className="space-y-2">
            <h3 className="font-medium text-[#333]">
              {item.name}
            </h3>

            <p className="text-sm text-gray-500">
              Dung tích: {item.volume}
            </p>
          </div>
        </div>
      </TableCell>

      {/* Đơn giá */}
      <TableCell className="text-center font-medium">
        {formatCurrency(item.price)}
      </TableCell>

      {/* Số lượng */}
      <TableCell className="text-center">
        <QuantitySelector
          value={item.quantity}
          onChange={(quantity) =>
            updateQuantity(
              item.id,
              item.volume,
              quantity
            )
          }
        />
      </TableCell>

      {/* Thành tiền */}
      <TableCell className="text-center font-semibold text-brand">
        {formatCurrency(item.price * item.quantity)}
      </TableCell>

      {/* Xóa sản phẩm */}
      <TableCell className="text-center">
        <ConfirmDialog
          title="Xóa sản phẩm"
          description={`Bạn có muốn xóa ${item.name} (${item.volume}) khỏi giỏ hàng không?`}
          confirmText="Xóa"
          onConfirm={handleRemove}
          trigger={
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Xóa ${item.name}`}
              className="text-gray-400 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 size={18} />
            </Button>
          }
        />
      </TableCell>
    </TableRow>
  );
}

export default CartItem;