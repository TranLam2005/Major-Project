import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import QuantitySelector from "@/components/common/QuantitySelector";

import ProductVariantSelector from "./ProductVariantSelector";
import AddToCartButton from "./AddtoCartButton";

import { useCartStore } from "@/stores/useCartStore";
import { formatCurrency } from "@/lib/formatCurrency";
import { ROUTES } from "@/constants/routes";

import type { ProductDetail } from "@/types/product";

interface ProductPurchaseProps {
  product: ProductDetail;
}

function ProductPurchase({
  product,
}: ProductPurchaseProps) {
  const navigate = useNavigate();

  const addItem = useCartStore((state) => state.addItem);

  const [selectedIndex, setSelectedIndex] = useState(() => {
    const index = product.variants.findIndex(
      (variant) => variant.available
    );

    return index >= 0 ? index : 0;
  });

  const [quantity, setQuantity] = useState(1);

  const selectedVariant =
    product.variants[selectedIndex];

  if (!selectedVariant) {
    return (
      <p className="text-red-500">
        Sản phẩm chưa có thông tin dung tích.
      </p>
    );
  }

  const cartProduct = {
    id: product.url,
    name: product.name,
    image: product.image,
    price: selectedVariant.price,
    volume: selectedVariant.volume,
  };

  const handleBuyNow = () => {
    if (!selectedVariant.available) return;

    addItem(cartProduct, quantity);

    navigate(ROUTES.CART);
  };

  return (
    <div className="space-y-5">
      {/* SKU và tình trạng */}
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <p>
          SKU:{" "}
          <span className="text-brand">
            {selectedVariant.sku || "Đang cập nhật"}
          </span>
        </p>

        <span className="text-gray-300">|</span>

        <p>
          Tình trạng:{" "}

          <span
            className={
              selectedVariant.available
                ? "font-medium text-brand"
                : "font-medium text-red-500"
            }
          >
            {selectedVariant.available
              ? "Còn hàng"
              : "Hết hàng"}
          </span>
        </p>
      </div>

      {/* Giá sản phẩm */}
      <div>
        <p className="text-[26px] font-bold text-brand">
          {formatCurrency(selectedVariant.price)}
        </p>
      </div>

      <Separator />

      {/* Dung tích */}
      <ProductVariantSelector
        variants={product.variants}
        selectedIndex={selectedIndex}
        onChange={(index) => {
          setSelectedIndex(index);
          setQuantity(1);
        }}
      />

      {/* Số lượng */}
      {selectedVariant.available && (
        <>
          <div className="flex items-center gap-5">
            <span className="text-sm font-semibold">
              Số lượng
            </span>

            <QuantitySelector
              value={quantity}
              onChange={setQuantity}
            />
          </div>

          {/* Tổng tiền khi mua nhiều */}
          {quantity > 1 && (
            <p className="text-sm text-gray-600">
              Tạm tính:{" "}

              <strong className="text-brand">
                {formatCurrency(
                  selectedVariant.price * quantity
                )}
              </strong>
            </p>
          )}

          {/* Nút mua hàng */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button
              type="button"
              onClick={handleBuyNow}
              className="
                h-12 rounded-[3px]
                bg-[#e53935]
                font-semibold uppercase
                text-white hover:bg-red-700
              "
            >
              <Zap size={18} />

              Mua ngay
            </Button>

            <AddToCartButton
              product={cartProduct}
              quantity={quantity}
              className="h-12 w-full uppercase"
            />
          </div>
        </>
      )}

      {!selectedVariant.available && (
        <Button
          disabled
          className="h-12 w-full uppercase"
        >
          Hết hàng
        </Button>
      )}
    </div>
  );
}

export default ProductPurchase;