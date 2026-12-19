import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import type { ProductDetail } from "@/types/product";

interface ProductTabsProps {
  product: ProductDetail;
}

const tabs = [
  {
    value: "information",
    label: "Thông tin sản phẩm",
  },
  {
    value: "guide",
    label: "Hướng dẫn sử dụng & bảo quản",
  },
  {
    value: "policy",
    label: "Chính sách đổi trả - bảo hành",
  },
];

function ProductTabs({ product }: ProductTabsProps) {
  return (
    <Tabs
      defaultValue="information"
      className="mt-10 gap-0"
    >
      <div className="overflow-x-auto border-b-2 border-brand">
        <TabsList className="h-auto min-w-max justify-start rounded-none bg-transparent p-0">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="
                rounded-none
                border-none
                px-5 py-4
                text-sm font-semibold
                uppercase
                text-[#333]
                shadow-none
                data-[state=active]:bg-brand
                data-[state=active]:text-white
                data-[state=active]:shadow-none
              "
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {/* Thông tin sản phẩm */}
      <TabsContent
        value="information"
        className="border border-t-0 p-5"
      >
        <h2 className="mb-5 text-lg font-semibold">
          {product.name}
        </h2>

        <div className="divide-y border">
          <div className="grid grid-cols-[35%_1fr]">
            <div className="bg-gray-50 p-3 font-medium">
              Thương hiệu
            </div>

            <div className="p-3">{product.brand}</div>
          </div>

          {Object.entries(product.specs).map(
            ([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[35%_1fr]"
              >
                <div className="bg-gray-50 p-3 font-medium">
                  {label}
                </div>

                <div className="p-3 leading-6">
                  {value}
                </div>
              </div>
            )
          )}

          <div className="grid grid-cols-[35%_1fr]">
            <div className="bg-gray-50 p-3 font-medium">
              Dung tích
            </div>

            <div className="p-3 leading-6">
              {product.variants
                .map((item) => item.volume)
                .join(", ")}
            </div>
          </div>
        </div>
      </TabsContent>

      {/* Hướng dẫn sử dụng */}
      <TabsContent
        value="guide"
        className="space-y-5 border border-t-0 p-5"
      >
        <div>
          <h3 className="mb-3 font-semibold text-brand">
            Hướng dẫn sử dụng
          </h3>

          <ul className="list-disc space-y-2 pl-5 leading-6">
            <li>
              Xịt nước hoa lên vùng cổ hoặc cổ tay.
            </li>

            <li>
              Không chà xát hai cổ tay sau khi xịt.
            </li>

            <li>
              Điều chỉnh lượng sử dụng phù hợp với hoàn cảnh.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-brand">
            Hướng dẫn bảo quản
          </h3>

          <ul className="list-disc space-y-2 pl-5 leading-6">
            <li>Bảo quản nơi khô ráo, thoáng mát.</li>

            <li>Tránh ánh nắng trực tiếp.</li>

            <li>Đậy kín nắp sau khi sử dụng.</li>
          </ul>
        </div>
      </TabsContent>

      {/* Chính sách */}
      <TabsContent
        value="policy"
        className="space-y-4 border border-t-0 p-5"
      >
        <h3 className="font-semibold text-brand">
          Chính sách đổi trả và bảo hành
        </h3>

        <p className="leading-7">
          Vui lòng tham khảo điều kiện và quy trình đổi trả
          của cửa hàng trước khi thực hiện yêu cầu.
        </p>

        <a
          href="https://parfumerie.vn/chinh-sach-doi-tra-bao-hanh"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand underline"
        >
          Xem chính sách chi tiết
        </a>
      </TabsContent>
    </Tabs>
  );
}

export default ProductTabs;