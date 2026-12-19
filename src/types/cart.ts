export interface CartProduct {
  id: string;
  name: string;
  image: string;
  price: number;
  volume: string;
}

export interface CartItemType extends CartProduct {
  quantity: number;
}

export interface CartState {
  items: CartItemType[];

  addItem: (
    product: CartProduct,
    quantity?: number
  ) => void;

  removeItem: (
    id: string,
    volume: string
  ) => void;

  updateQuantity: (
    id: string,
    volume: string,
    quantity: number
  ) => void;

  clearCart: () => void;
}