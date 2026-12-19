import { ArrowRight, SearchX } from "lucide-react";

import SearchProductItem from "./SearchProductItem";
import SearchSkeleton from "./SearchSkeleton";

import type { SearchProduct } from "@/types/search";

interface SearchSuggestionsProps {
  keyword: string;
  products: SearchProduct[];
  total: number;
  isLoading: boolean;
  error: string | null;
  activeIndex: number;
  listId: string;
  onActiveChange: (index: number) => void;
  onSelect: (product: SearchProduct) => void;
  onViewAll: () => void;
}

function SearchSuggestions({
  keyword,
  products,
  total,
  isLoading,
  error,
  activeIndex,
  listId,
  onActiveChange,
  onSelect,
  onViewAll,
}: SearchSuggestionsProps) {
  if (isLoading) {
    return <SearchSkeleton />;
  }

  if (error) {
    return (
      <div className="p-5 text-center text-sm text-red-500">
        {error}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 px-4 py-8">
        <SearchX
          size={36}
          className="text-gray-400"
        />

        <p className="break-words text-center text-sm text-gray-500">
          Không tìm thấy sản phẩm phù hợp với{" "}
          <strong className="text-gray-800">
            "{keyword}"
          </strong>
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Tiêu đề */}
      <div className="border-b bg-gray-50 px-3 py-2">
        <h3 className="text-xs font-semibold uppercase text-gray-500">
          Sản phẩm gợi ý
        </h3>
      </div>

      {/* Danh sách sản phẩm */}
      <div
        id={listId}
        role="listbox"
        aria-label="Sản phẩm gợi ý"
        className="max-h-[360px] overflow-y-auto"
      >
        {products.map((product, index) => (
          <SearchProductItem
            key={product.id}
            id={`${listId}-${index}`}
            product={product}
            keyword={keyword}
            active={activeIndex === index}
            onMouseEnter={() => onActiveChange(index)}
            onSelect={() => onSelect(product)}
          />
        ))}
      </div>

      {/* Xem tất cả */}
      <button
        type="button"
        onClick={onViewAll}
        className="
          flex
          w-full
          items-center
          justify-center
          gap-2
          py-3
          text-sm
          font-semibold
          text-brand
          transition-colors
          hover:bg-emerald-50
        "
      >
        Xem tất cả {total} kết quả

        <ArrowRight size={16} />
      </button>
    </div>
  );
}

export default SearchSuggestions;