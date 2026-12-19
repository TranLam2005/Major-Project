import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import HighlightText from "./HighlightText";

import { cn } from "@/lib/utils";

import type { SearchProduct } from "@/types/search";

interface SearchProductItemProps {
  product: SearchProduct;
  keyword: string;
  active?: boolean;
  onSelect: () => void;
  onMouseEnter: () => void;
  id: string;
}

function SearchProductItem({
  product,
  keyword,
  active = false,
  onSelect,
  onMouseEnter,
  id,
}: SearchProductItemProps) {
  return (
    <div
      id={id}
      role="option"
      aria-selected={active}
      onMouseEnter={onMouseEnter}
      onClick={onSelect}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3",
        "border-b border-gray-100 p-3",
        "text-left transition-colors duration-150",
        "hover:bg-emerald-50",
        active && "bg-emerald-50"
      )}
    >
      <div className="size-16 shrink-0 overflow-hidden rounded-sm bg-white">
        <img
          src={product.image}
          alt={product.name}
          className="size-full object-contain"
        />
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="line-clamp-2 text-sm font-medium text-[#333]">
              <HighlightText
                text={product.name}
                keyword={keyword}
              />
            </span>
          </TooltipTrigger>

          <TooltipContent
            side="top"
            className="max-w-[260px]"
          >
            {product.name}
          </TooltipContent>
        </Tooltip>

        <p className="text-sm font-semibold text-brand">
          {product.price}
        </p>
      </div>
    </div>
  );
}

export default SearchProductItem;