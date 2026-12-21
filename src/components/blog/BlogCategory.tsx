import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { menu } from "@/data";
import { cn } from "@/lib/utils";

import AppLink from "@/components/common/AppLink";

function BlogCategory() {
  const [openCategory, setOpenCategory] = useState<
    string | null
  >(null);

  const handleToggle = (name: string) => {
    setOpenCategory((prev) =>
      prev === name ? null : name
    );
  };

  return (
    <nav
      aria-label="Danh mục Blog"
      className="w-full border border-gray-200 bg-white"
    >
      {/* Tiêu đề */}
      <h2
        className="
          bg-brand
          px-4 py-3
          text-sm
          font-bold
          uppercase
          text-white
        "
      >
        Danh mục
      </h2>

      {/* Danh sách */}
      <ul className="mx-4 divide-y divide-gray-100">
        {menu.map(({ name, url, items }) => {
          const isOpen = openCategory === name;

          const hasChildren = items.length > 0;

          return (
            <li
              key={name}
              className="
                !block
                !h-auto
                !max-h-none
                w-full
              "
            >
              {!hasChildren ? (
                <AppLink
                  href={url}
                  className="
                    block
                    py-3
                    text-sm
                    text-[#333]
                    transition-colors
                    hover:text-brand
                  "
                >
                  {name}
                </AppLink>
              ) : (
                <>
                  {/* Danh mục cha */}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleToggle(name)}
                    className={cn(
                      "flex w-full items-center justify-between",
                      "py-3 text-left text-sm",
                      "transition-colors hover:text-brand",

                      isOpen
                        ? "font-medium text-brand"
                        : "text-[#333]"
                    )}
                  >
                    <span>{name}</span>

                    <ChevronDown
                      size={16}
                      className={cn(
                        "shrink-0 transition-transform duration-200",

                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {/* Danh mục con */}
                  {isOpen && (
                    <ul
                      className="
                        max-h-64
                        overflow-y-auto
                        overscroll-contain
                        pb-2
                        pl-3
                      "
                    >
                      {items.map((child, index) => (
                        <li
                          key={`${child.url}-${index}`}
                          className="!block !h-auto"
                        >
                          <AppLink
                            href={child.url}
                            className="
                              block
                              py-2
                              pr-2
                              text-sm
                              leading-5
                              text-gray-600
                              transition-colors
                              hover:text-brand
                            "
                          >
                            {child.name}
                          </AppLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default BlogCategory;