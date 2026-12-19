import {
  useEffect,
  useId,
  useState,
} from "react";

import type { KeyboardEvent } from "react";

import { useNavigate } from "react-router-dom";

import {
  Search,
  X,
  LoaderCircle,
} from "lucide-react";

import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";

import { Input } from "@/components/ui/input";

import { useProductSearch } from "@/hooks/useProductSearch";

import SearchSuggestions from "./SearchSuggestion";

import { ROUTES } from "@/constants/routes";

import type { SearchProduct } from "@/types/search";

function SearchBar() {
  const navigate = useNavigate();

  const listId = useId();

  const [keyword, setKeyword] = useState("");

  const [open, setOpen] = useState(false);

  const [activeIndex, setActiveIndex] = useState(-1);

  const {
    products,
    total,
    isLoading,
    error,
  } = useProductSearch(keyword, {
    delay: 500,
    limit: 5,
    minLength: 2,
    enabled: open,
  });

  const canSearch = keyword.trim().length >= 2;

  // Cuộn đến sản phẩm được chọn bằng bàn phím
  useEffect(() => {
    if (activeIndex < 0) return;

    document
      .getElementById(`${listId}-${activeIndex}`)
      ?.scrollIntoView({
        block: "nearest",
      });
  }, [activeIndex, listId]);

  const handleClear = () => {
    setKeyword("");
    setOpen(false);
    setActiveIndex(-1);
  };

  const handleSearch = () => {
    const value = keyword.trim();

    if (value.length < 2) return;

    navigate(
      `${ROUTES.SEARCH}?query=${encodeURIComponent(value)}`
    );

    setOpen(false);
    setActiveIndex(-1);
  };

  const handleSelect = (product: SearchProduct) => {
    setOpen(false);
    setKeyword("");
    setActiveIndex(-1);

    navigate(
      `${ROUTES.PRODUCT}/${encodeURIComponent(product.slug)}`
    );
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.nativeEvent.isComposing) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();

        if (!canSearch) return;

        setOpen(true);

        if (products.length > 0) {
          setActiveIndex((prev) =>
            prev >= products.length - 1
              ? 0
              : prev + 1
          );
        }

        break;

      case "ArrowUp":
        event.preventDefault();

        if (!canSearch) return;

        setOpen(true);

        if (products.length > 0) {
          setActiveIndex((prev) =>
            prev <= 0
              ? products.length - 1
              : prev - 1
          );
        }

        break;

      case "Enter":
        event.preventDefault();

        if (
          open &&
          activeIndex >= 0 &&
          products[activeIndex] &&
          !isLoading
        ) {
          handleSelect(products[activeIndex]);
        } else {
          handleSearch();
        }

        break;

      case "Escape":
        setOpen(false);
        setActiveIndex(-1);

        break;
    }
  };

  return (
    <div className="relative w-full lg:max-w-[250px]">
      <Popover
        open={open && canSearch}
        onOpenChange={(value) => {
          setOpen(value);

          if (!value) {
            setActiveIndex(-1);
          }
        }}
        modal={false}
      >
        <PopoverAnchor asChild>
          <div
            data-search-anchor
            className="relative flex w-full items-center"
          >
            <Input
              type="text"
              role="combobox"
              aria-label="Tìm kiếm sản phẩm"
              aria-autocomplete="list"
              aria-expanded={open && canSearch}
              aria-controls={
                open && products.length > 0
                  ? listId
                  : undefined
              }
              aria-activedescendant={
                activeIndex >= 0
                  ? `${listId}-${activeIndex}`
                  : undefined
              }
              placeholder="Tìm kiếm sản phẩm..."
              autoComplete="off"
              value={keyword}
              onChange={(event) => {
                const value = event.target.value;

                setKeyword(value);
                setOpen(value.trim().length >= 2);
                setActiveIndex(-1);
              }}
              onFocus={() => {
                if (canSearch) {
                  setOpen(true);
                }
              }}
              onKeyDown={handleKeyDown}
              className="
                h-10
                w-full
                rounded-[3px]
                border-none
                bg-white
                pl-3
                pr-20
                text-sm
                text-[#333]
                shadow-none
                placeholder:text-[#959595]
                focus-visible:ring-0
              "
            />

            <div className="absolute right-2 flex items-center gap-2">
              {isLoading ? (
                <LoaderCircle
                  size={16}
                  className="animate-spin text-gray-400"
                />
              ) : (
                keyword && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Xóa từ khóa"
                    className="text-gray-400 hover:text-red-500"
                  >
                    <X size={16} />
                  </button>
                )
              )}

              <button
                type="button"
                onClick={handleSearch}
                aria-label="Tìm kiếm"
                className="p-1 text-gray-500 hover:text-brand"
              >
                <Search size={18} />
              </button>
            </div>
          </div>
        </PopoverAnchor>

        <PopoverContent
          align="start"
          side="bottom"
          sideOffset={6}
          collisionPadding={12}
          onOpenAutoFocus={(event) =>
            event.preventDefault()
          }
          onCloseAutoFocus={(event) =>
            event.preventDefault()
          }
          onInteractOutside={(event) => {
            const target = event.target;

            if (
              target instanceof Element &&
              target.closest("[data-search-anchor]")
            ) {
              event.preventDefault();
            }
          }}
          className="
            z-50
            w-[calc(100vw-30px)]
            max-w-[400px]
            overflow-hidden
            rounded-[4px]
            border
            border-gray-200
            bg-white
            p-0
            text-gray-800
            shadow-xl
            md:w-[380px]
          "
        >
          <SearchSuggestions
            listId={listId}
            keyword={keyword}
            products={products}
            total={total}
            isLoading={isLoading}
            error={error}
            activeIndex={activeIndex}
            onActiveChange={setActiveIndex}
            onSelect={handleSelect}
            onViewAll={handleSearch}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default SearchBar;