import {
  Link,
  useSearchParams,
} from "react-router-dom";

import { SearchX } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";

import { useProductSearch } from "@/hooks/useProductSearch";

import { ROUTES } from "@/constants/routes";
import AppBreadcrumb from "@/components/common/AppBreadcrumb";

function SearchPage() {
  const [searchParams] = useSearchParams();

  const keyword = searchParams.get("query")?.trim() ?? "";

  const {
    products,
    total,
    isLoading,
    error,
    isValid,
  } = useProductSearch(keyword, {
    delay: 0,
    limit: 100,
    minLength: 2,
  });

  return (
    <>
      <AppBreadcrumb
        items={[
          {
            label: "Tìm kiếm",
          },
        ]}
      />

      <section className="wrap my-8">
        <h1 className="mb-2 text-xl font-semibold text-[#333]">
          Kết quả tìm kiếm
        </h1>

        <p className="mb-6 text-sm text-gray-500">
          Từ khóa:{" "}

          <strong className="text-brand">
            "{keyword}"
          </strong>

          {!isLoading && isValid && !error && (
            <span> ({total} sản phẩm)</span>
          )}
        </p>

        {!isValid && (
          <p className="py-10 text-center">
            Vui lòng nhập ít nhất 2 ký tự.
          </p>
        )}

        {isLoading && (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: 10 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <Skeleton className="aspect-square w-full" />

                <Skeleton className="h-4 w-4/5" />

                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        )}

        {error && (
          <p className="py-10 text-center text-red-500">
            {error}
          </p>
        )}

        {!isLoading &&
          isValid &&
          !error &&
          products.length === 0 && (
            <div className="flex flex-col items-center gap-4 py-16">
              <SearchX
                size={64}
                strokeWidth={1}
                className="text-gray-300"
              />

              <h2 className="text-lg font-medium">
                Không tìm thấy sản phẩm
              </h2>

              <p className="text-sm text-gray-500">
                Hãy thử tìm kiếm bằng từ khóa khác.
              </p>

              <Link
                to={ROUTES.HOME}
                className="rounded-sm bg-brand px-6 py-3 text-white hover:!text-white"
              >
                Quay lại trang chủ
              </Link>
            </div>
          )}

        {!isLoading && !error && products.length > 0 && (
          <div className="grid grid-cols-2 border-l border-t border-gray-200 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`${ROUTES.PRODUCT}/${encodeURIComponent(product.slug)}`}
                className="group border-b border-r border-gray-200 p-3"
              >
                <div className="overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="aspect-square w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-3 line-clamp-2 min-h-10 text-sm font-medium group-hover:text-brand">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm font-semibold text-brand">
                  {product.price}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default SearchPage;