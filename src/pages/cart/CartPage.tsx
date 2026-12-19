import AppBreadcrumb from "@/components/common/AppBreadcrumb";

import CartEmpty from "@/components/cart/CartEmpty";
import CartTable from "@/components/cart/CartTable";
import CartSummary from "@/components/cart/CartSummary";

import {
  useCartStore,
  selectCartCount,
} from "@/stores/useCartStore";

function CartPage() {
  const totalQuantity = useCartStore(selectCartCount);

  const isEmpty = totalQuantity === 0;

  return (
    <>
      <AppBreadcrumb
        items={[
          {
            label: "Giỏ hàng",
          },
        ]}
      />

      <section className="wrap mb-12 mt-6">
        <h1 className="mb-5 text-lg font-medium uppercase text-[#333]">
          Giỏ hàng{" "}

          <span className="text-sm font-normal normal-case text-gray-500">
            ({totalQuantity} sản phẩm)
          </span>
        </h1>

        {isEmpty ? (
          <CartEmpty />
        ) : (
          <>
            <CartTable />

            <CartSummary />
          </>
        )}
      </section>
    </>
  );
}

export default CartPage;