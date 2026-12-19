import { products, categories } from "@/data";

import productDetails from "@/data/ProductDetails.json";

import { getProductSlug } from "@/lib/getProductSlug";

import type {
  ProductDetail,
  ProductDetailData,
} from "@/types/product";

import type { Product } from "@/data";

const details: Record<string, ProductDetailData> =
  productDetails;

export const productService = {
  getProductBySlug(slug: string): ProductDetail | null {
    const product = products.find(
      (item) => getProductSlug(item.url) === slug
    );

    if (!product) return null;

    const detail = details[product.url];

    if (!detail) return null;

    return {
      ...product,
      ...detail,
      slug,
    };
  },

  getRelatedProducts(
    product: ProductDetail,
    limit = 10
  ): Product[] {
    const category = categories.find((category) =>
      category.products.some(
        (item) => item.url === product.url
      )
    );

    if (!category) return [];

    return category.products
      .filter((item) => item.url !== product.url)
      .sort((a, b) => {
        const sameBrandA =
          details[a.url]?.brand === product.brand;

        const sameBrandB =
          details[b.url]?.brand === product.brand;

        return Number(sameBrandB) - Number(sameBrandA);
      })
      .slice(0, limit);
  },
};
