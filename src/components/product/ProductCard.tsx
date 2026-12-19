import { Link } from "react-router-dom";

import { Eye, ShoppingCart } from "lucide-react";

import { ROUTES } from "@/constants/routes";
import { getProductSlug } from "@/lib/getProductSlug";

import type { Product } from "@/data";

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

function ProductCard({
  product,
  onSelect,
}: ProductCardProps) {
  const productPath = `${ROUTES.PRODUCT}/${getProductSlug(
    product.url
  )}`;

  return (
    <article className="group relative h-full border-b border-r border-gray-200 bg-white p-1">
      <div className="relative overflow-hidden">
        <Link to={productPath}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="
              aspect-square w-full
              object-contain
              transition-transform duration-300
              group-hover:scale-105
            "
          />
        </Link>

        <div
          className="
            absolute bottom-3 left-1/2
            flex -translate-x-1/2 gap-2
            opacity-100 transition-opacity
            lg:opacity-0
            lg:group-hover:opacity-100
            focus-within:opacity-100
          "
        >
          <Link
            to={productPath}
            aria-label="Chọn dung tích"
            className="round"
          >
            <ShoppingCart size={17} />
          </Link>

          <button
            type="button"
            onClick={() => onSelect(product)}
            aria-label="Xem nhanh"
            className="round"
          >
            <Eye size={18} />
          </button>
        </div>
      </div>

      <div className="px-2 pb-4 pt-2">
        <h3 className="line-clamp-2 h-10 text-sm text-black">
          <Link
            to={productPath}
            className="hover:text-brand"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 text-sm font-semibold text-brand">
          {product.price}
        </p>
      </div>
    </article>
  );
}

export default ProductCard;