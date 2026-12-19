import { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { slides } from "@/data";
export default function Hero() {
  const [index, set] = useState(0);
  const [paused, pause] = useState(false);
  const start = useRef(0);
  function move(delta: number) {
    set((i) => (i + slides.length + delta) % slides.length);
  }
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const id = setInterval(() => move(1), 6000);
    return () => clearInterval(id);
  }, [paused, index]);
  return (
    <section
      aria-label="Bộ sưu tập"
      className="group relative aspect-[2/1] overflow-hidden bg-brand"
      onMouseEnter={() => pause(true)}
      onMouseLeave={() => pause(false)}
      onFocus={() => pause(true)}
      onBlur={() => pause(false)}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = start.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 45) move(Math.sign(dx));
      }}
    >
      {slides.map(({ image, url }, i) => (
        <a
          key={image}
          href={url}
          aria-hidden={i !== index}
          tabIndex={i === index ? 0 : -1}
          className={
            "absolute inset-0 motion-safe:transition-opacity duration-700 " +
            (i === index ? "opacity-100" : "opacity-0 pointer-events-none")
          }
        >
          <img
            src={image}
            alt={
              [
                "Parfumerie – Merry Christmas",
                "Bộ sưu tập Giáng sinh",
                "Nước hoa Le Labo",
                "Cửa hàng Parfumerie",
              ][i]
            }
            className="size-full object-cover"
            fetchPriority={i === 0 ? "high" : "low"}
          />
        </a>
      ))}
      {[-1, 1].map((d) => (
        <button
          key={d}
          onClick={() => move(d)}
          aria-label={d < 0 ? "Ảnh trước" : "Ảnh sau"}
          className={
            "absolute top-1/2 -translate-y-1/2 text-white bg-black/25 p-2 opacity-0 group-hover:opacity-100 focus:opacity-100 " +
            (d < 0 ? "left-0" : "right-0")
          }
        >
          {d < 0 ? <ChevronLeft /> : <ChevronRight />}
        </button>
      ))}
      <div className="absolute bottom-2 lg:bottom-5 left-1/2 -translate-x-1/2 flex">
        {slides.map((s, i) => (
          <button
            key={s.image}
            className="p-1"
            aria-current={index === i}
            aria-label={"Ảnh " + (i + 1)}
            onClick={() => set(i)}
          >
            <span
              className={
                "block size-2.5 rounded-full border border-white " +
                (index === i ? "bg-brand" : "bg-white")
              }
            />
          </button>
        ))}
      </div>
    </section>
  );
}
