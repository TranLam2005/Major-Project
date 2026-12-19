import { useMemo } from "react";
import { useParams } from "react-router-dom";

import { productService } from "@/services/productService";

export function useProductDetail() {
  const { slug } = useParams<{ slug: string }>();

  const product = useMemo(() => {
    if (!slug) return null;

    return productService.getProductBySlug(slug);
  }, [slug]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return productService.getRelatedProducts(product);
  }, [product]);

  return {
    product,
    relatedProducts,
  };
}