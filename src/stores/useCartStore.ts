import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { CartState } from "@/types/cart";

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      // Thêm sản phẩm vào giỏ hàng
      addItem: (product, quantity = 1) => {
        if (
          !Number.isInteger(quantity) ||
          quantity < 1 ||
          !Number.isFinite(product.price) ||
          product.price < 0
        ) {
          return;
        }

        set((state) => {
          const existingItem = state.items.find(
            (item) =>
              item.id === product.id &&
              item.volume === product.volume
          );

          // Sản phẩm cùng dung tích đã tồn tại
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === product.id &&
                item.volume === product.volume
                  ? {
                      ...item,
                      quantity: item.quantity + quantity,
                    }
                  : item
              ),
            };
          }

          // Sản phẩm mới
          return {
            items: [
              ...state.items,
              {
                ...product,
                quantity,
              },
            ],
          };
        });
      },

      // Xóa một sản phẩm
      removeItem: (id, volume) => {
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(item.id === id && item.volume === volume)
          ),
        }));
      },

      // Cập nhật số lượng
      updateQuantity: (id, volume, quantity) => {
        if (!Number.isInteger(quantity) || quantity < 1) {
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.id === id && item.volume === volume
              ? { ...item, quantity }
              : item
          ),
        }));
      },

      // Xóa toàn bộ giỏ hàng
      clearCart: () => {
        set({ items: [] });
      },
    }),
    {
      name: "parfumerie-cart",
    }
  )
);

// Tổng số lượng sản phẩm
export const selectCartCount = (state: CartState) =>
  state.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

// Tổng tiền giỏ hàng
export const selectCartTotal = (state: CartState) =>
  state.items.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );