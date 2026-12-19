import { Link } from "react-router-dom";

import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

import ProductPurchase from "./ProductPurchase";

import { productService } from "@/services/productService";

import { getProductSlug } from "@/lib/getProductSlug";

import { ROUTES } from "@/constants/routes";

import type { Product } from "@/data";

interface QuickViewProps {
  product: Product;
  close: () => void;
}

function QuickView({
  product,
  close,
}: QuickViewProps) {
  const slug = getProductSlug(product.url);

  const detail = productService.getProductBySlug(slug);

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
          <img
            src={detail?.images[0] ?? product.image}
            alt={product.name}
            className="aspect-square w-full object-contain"
          />

          <div className="space-y-5">
            <DialogTitle className="text-xl font-medium">
              {product.name}
            </DialogTitle>

            {detail ? (
              <ProductPurchase
                key={slug}
                product={detail}
              />
            ) : (
              <p className="font-semibold text-brand">
                {product.price}
              </p>
            )}

            <Link
              to={`${ROUTES.PRODUCT}/${slug}`}
              onClick={close}
              className="inline-block text-sm text-brand underline"
            >
              Xem chi tiết sản phẩm
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default QuickView;