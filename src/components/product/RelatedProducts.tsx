import { useState } from "react";

import Carousel from "@/components/common/Carousel";

import ProductCard from "./ProductCard";
import QuickView from "./QuickView";

import type { Product } from "@/data";

interface RelatedProductsProps {
  products: Product[];
}

function RelatedProducts({
  products,
}: RelatedProductsProps) {
  const [selectedProduct, setSelectedProduct] =
    useState<Product | null>(null);

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="my-10">
      <h2 className="mb-6 text-center text-xl font-semibold uppercase text-[#333]">
        <span className="border-b-2 border-brand pb-2">
          Sản phẩm liên quan
        </span>
      </h2>

      <div className="border-l border-t border-gray-200">
        <Carousel
          items={products}
          label="Sản phẩm liên quan"
          columns="
            auto-cols-[50%]
            sm:auto-cols-[33.333333%]
            md:auto-cols-[25%]
            lg:auto-cols-[20%]
          "
          render={(product) => (
            <ProductCard
              product={product}
              onSelect={setSelectedProduct}
            />
          )}
        />
      </div>

      {selectedProduct && (
        <QuickView
          product={selectedProduct}
          close={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}

export default RelatedProducts;