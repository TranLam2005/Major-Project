import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { useCartStore } from "@/stores/useCartStore";
import { cn } from "@/lib/utils";

import type { CartProduct } from "@/types/cart";

interface AddToCartButtonProps {
  product: CartProduct;
  quantity?: number;
  className?: string;
}

function AddToCartButton({
  product,
  quantity = 1,
  className,
}: AddToCartButtonProps) {
  const addItem = useCartStore(
    (state) => state.addItem
  );

  const handleAddToCart = () => {
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      !Number.isFinite(product.price) ||
      product.price < 0
    ) {
      toast.error("Thông tin sản phẩm không hợp lệ");
      return;
    }

    addItem(product, quantity);

    toast.success("Thêm vào giỏ hàng thành công", {
      description: `${product.name} - ${product.volume}`,
    });
  };

  return (
    <Button
      type="button"
      onClick={handleAddToCart}
      className={cn(
        "h-11 rounded-[3px] bg-brand px-5",
        "text-white hover:bg-[#09674f]",
        className
      )}
    >
      <ShoppingCart size={18} />

      Thêm vào giỏ hàng
    </Button>
  );
}

export default AddToCartButton;