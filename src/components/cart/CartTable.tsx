import { Trash2 } from "lucide-react";
import { toast } from "sonner";

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import CartItem from "./CartItem";

import QuantitySelector from "@/components/common/QuantitySelector";
import ConfirmDialog from "@/components/common/ConfirmDialog";

import { useCartStore } from "@/stores/useCartStore";
import { formatCurrency } from "@/lib/formatCurrency";

function CartTable() {
  const items = useCartStore((state) => state.items);

  const updateQuantity = useCartStore(
    (state) => state.updateQuantity
  );

  const removeItem = useCartStore(
    (state) => state.removeItem
  );

  return (
    <>
      {/* Desktop */}
      <div className="hidden border border-gray-200 md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#f7f7f7]">
              <TableHead className="h-12 w-[40%] pl-5 font-semibold">
                Sản phẩm
              </TableHead>

              <TableHead className="text-center font-semibold">
                Đơn giá
              </TableHead>

              <TableHead className="text-center font-semibold">
                Số lượng
              </TableHead>

              <TableHead className="text-center font-semibold">
                Thành tiền
              </TableHead>

              <TableHead className="text-center font-semibold">
                Xóa
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {items.map((item) => (
              <CartItem
                key={`${item.id}-${item.volume}`}
                item={item}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile */}
      <div className="divide-y md:hidden">
        {items.map((item) => (
          <div
            key={`${item.id}-${item.volume}`}
            className="flex gap-3 py-5"
          >
            <img
              src={item.image}
              alt={item.name}
              className="size-20 shrink-0 object-contain"
            />

            <div className="min-w-0 flex-1 space-y-2">
              <h3 className="text-sm font-medium">
                {item.name}
              </h3>

              <p className="text-xs text-gray-500">
                Dung tích: {item.volume}
              </p>

              <p className="text-sm text-gray-600">
                {formatCurrency(item.price)}
              </p>

              <div className="flex items-center justify-between">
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

                <ConfirmDialog
                  title="Xóa sản phẩm"
                  description={`Xóa ${item.name} khỏi giỏ hàng?`}
                  confirmText="Xóa"
                  onConfirm={() => {
                    removeItem(item.id, item.volume);

                    toast.success("Đã xóa sản phẩm");
                  }}
                  trigger={
                    <button
                      type="button"
                      aria-label="Xóa sản phẩm"
                      className="p-2 text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  }
                />
              </div>

              <p className="font-semibold text-brand">
                {formatCurrency(item.price * item.quantity)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default CartTable;