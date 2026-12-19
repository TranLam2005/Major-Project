import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = Number.MAX_SAFE_INTEGER,
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center">
      <Button
        type="button"
        variant="outline"
        size="icon"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        aria-label="Giảm số lượng"
        className="size-9 rounded-none shadow-none"
      >
        <Minus size={14} />
      </Button>

      <Input
        type="number"
        min={min}
        max={max}
        value={value}
        aria-label="Số lượng"
        onChange={(event) => {
          const quantity = Number(event.target.value);

          if (
            Number.isInteger(quantity) &&
            quantity >= min &&
            quantity <= max
          ) {
            onChange(quantity);
          }
        }}
        className="
          h-9
          w-12
          rounded-none
          border-x-0
          px-1
          text-center
          shadow-none
          focus-visible:ring-0
          [appearance:textfield]
          [&::-webkit-inner-spin-button]:appearance-none
          [&::-webkit-outer-spin-button]:appearance-none
        "
      />

      <Button
        type="button"
        variant="outline"
        size="icon"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        aria-label="Tăng số lượng"
        className="size-9 rounded-none shadow-none"
      >
        <Plus size={14} />
      </Button>
    </div>
  );
}

export default QuantitySelector;