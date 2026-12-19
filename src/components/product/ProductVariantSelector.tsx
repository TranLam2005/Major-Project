import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

import type { ProductVariant } from "@/types/product";

interface ProductVariantSelectorProps {
  variants: ProductVariant[];
  selectedIndex: number;
  onChange: (index: number) => void;
}

function ProductVariantSelector({
  variants,
  selectedIndex,
  onChange,
}: ProductVariantSelectorProps) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-[#333]">
        Dung tích
      </p>

      <div className="flex flex-wrap gap-2">
        {variants.map((variant, index) => {
          const isSelected = selectedIndex === index;

          return (
            <Button
              key={variant.volume}
              type="button"
              variant="outline"
              disabled={!variant.available}
              aria-pressed={isSelected}
              onClick={() => onChange(index)}
              className={cn(
                "relative h-10 overflow-hidden",
                "rounded-[2px] bg-white px-4",
                "text-sm font-normal shadow-none",
                "hover:border-brand hover:text-brand",

                isSelected
                  ? "border-brand text-brand"
                  : "border-gray-300 text-gray-700",

                !variant.available &&
                  "line-through opacity-50"
              )}
            >
              {variant.volume}

              {isSelected && (
                <span
                  className="
                    absolute bottom-0 right-0
                    flex size-4
                    items-end justify-end
                    bg-brand text-white
                    [clip-path:polygon(100%_0,0_100%,100%_100%)]
                  "
                >
                  <Check size={10} />
                </span>
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
}

export default ProductVariantSelector;