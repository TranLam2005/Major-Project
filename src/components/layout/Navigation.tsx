import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { menu } from "@/data";

export default function Navigation({ visible }: { visible: boolean }) {
  const [active, set] = useState("");
  return (
    <nav
      onKeyDown={(e) => {
        if (e.key === "Escape") set("");
      }}
      onMouseLeave={() => set("")}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set("");
      }}
      className={
        (visible ? "block" : "hidden") +
        " lg:block absolute lg:relative top-full lg:top-auto w-full bg-white text-black shadow-sm max-lg:max-h-[75dvh] max-lg:overflow-y-auto"
      }
    >
      <div className="wrap relative lg:flex justify-between">
        {menu.map(({ name, url, items }) => {
          const large = items.length > 10;
          return (
            <div
              key={name}
              onMouseEnter={() => {
                if (
                  window.matchMedia("(hover:hover) and (min-width:992px)")
                    .matches
                )
                  set(name);
              }}
              className={large ? "" : "relative"}
            >
              <div className="flex justify-between items-center lg:justify-center xl:px-4 hover:text-brand">
                {large ? (
                  <button
                    className="py-3 uppercase text-[15px] font-medium"
                    onClick={() => set(name)}
                  >
                    {name}
                  </button>
                ) : (
                  <a
                    href={url}
                    className="py-3 uppercase text-[15px] font-medium"
                  >
                    {name}
                  </a>
                )}
                {!!items.length && (
                  <button
                    aria-label={"Mở mục " + name}
                    aria-expanded={active === name}
                    onClick={() => set(active === name ? "" : name)}
                    className="p-2 lg:p-1"
                  >
                    <ChevronDown size={14} />
                  </button>
                )}
              </div>
              {active === name && !!items.length && (
                <div
                  className={
                    "bg-white lg:shadow-xl lg:absolute top-full left-0 grid max-h-[60vh] overflow-auto p-3 " +
                    (large ? "w-full grid-cols-2 lg:grid-cols-6" : "min-w-52")
                  }
                >
                  {items.map((a, i) => (
                    <a
                      className="p-2 text-xs hover:bg-stone-100"
                      href={a.url}
                      key={i}
                    >
                      {a.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
