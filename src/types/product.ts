import type { Product } from "@/data";

export interface ProductVariant {
  volume: string;
  price: number;
  sku: string;
  available: boolean;
}

export interface ProductDetailData {
  brand: string;
  specs: Record<string, string>;
  images: string[];
  variants: ProductVariant[];
}

export interface ProductDetail
  extends Product, ProductDetailData {
  slug: string;
}