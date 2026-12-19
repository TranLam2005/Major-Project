import { Badge } from "@/components/ui/badge";

import ProductPurchase from "./ProductPurchase";

import type { ProductDetail } from "@/types/product";

interface ProductInfoProps {
  product: ProductDetail;
}

function ProductInfo({ product }: ProductInfoProps) {
  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-medium leading-8 text-[#333]">
        {product.name}
      </h1>

      {/* Thương hiệu */}
      <p className="text-sm text-gray-600">
        Thương hiệu:{" "}

        <span className="font-medium text-brand">
          {product.brand}
        </span>
      </p>

      {/* Thuộc tính sản phẩm */}
      <div className="space-y-3">
        {product.specs["Giới tính"] && (
          <div className="flex items-center gap-4">
            <span className="w-20 text-sm font-medium">
              Giới tính
            </span>

            <Badge
              variant="outline"
              className="rounded-sm border-brand px-4 py-2 text-brand"
            >
              {product.specs["Giới tính"]}
            </Badge>
          </div>
        )}

        {product.specs["Xuất xứ"] && (
          <div className="flex items-center gap-4">
            <span className="w-20 text-sm font-medium">
              Xuất xứ
            </span>

            <Badge
              variant="outline"
              className="rounded-sm border-brand px-4 py-2 text-brand"
            >
              {product.specs["Xuất xứ"]}
            </Badge>
          </div>
        )}
      </div>

      <ProductPurchase
        key={product.slug}
        product={product}
      />
    </div>
  );
}

export default ProductInfo;