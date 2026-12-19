export interface ProductVariant {
  volume: string;
  price: number;
}

export const productVariants: Record<string, ProductVariant[]> = {
  "https://parfumerie.vn/creed-aventus-for-men-edp": [
    {
      volume: "10ml",
      price: 795000,
    },
    {
      volume: "100ml",
      price: 7800000,
    },
  ],
};