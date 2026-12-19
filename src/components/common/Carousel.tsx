import { useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
type Props<T> = {
  items: T[];
  render: (item: T) => ReactNode;
  columns: string;
  label: string;
};
export default function Carousel<T extends { url: string }>({
  items,
  render,
  columns,
  label,
}: Props<T>) {
  const track = useRef<HTMLDivElement>(null);
  function move(step: number) {
    const el = track.current;
    if (!el) return;
    const end = el.scrollWidth - el.clientWidth;
    const next = el.scrollLeft + step * el.clientWidth;
    el.scrollTo({
      left:
        step > 0 && el.scrollLeft >= end - 2
          ? 0
          : step < 0 && el.scrollLeft < 2
            ? end
            : next,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  return (
    <div className="relative" role="region" aria-label={label}>
      <div
        ref={track}
        className={
          "grid grid-flow-col overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] " +
          columns
        }
      >
        {items.map((item, i) => (
          <div key={item.url + i} className="snap-start min-w-0">
            {render(item)}
          </div>
        ))}
      </div>
      <button
        aria-label={label + " trước"}
        className="round absolute top-1/2 -translate-y-1/2 left-1"
        onClick={() => move(-1)}
      >
        <ChevronLeft />
      </button>
      <button
        aria-label={label + " tiếp theo"}
        className="round absolute top-1/2 -translate-y-1/2 right-1"
        onClick={() => move(1)}
      >
        <ChevronRight />
      </button>
    </div>
  );
}
