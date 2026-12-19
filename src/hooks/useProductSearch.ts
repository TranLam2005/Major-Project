import { useEffect, useState } from "react";

import { useDebounce } from "@/hooks/useDebounce";
import { searchService } from "@/services/serviceSearch";

import type { SearchProduct } from "@/types/search";

interface UseProductSearchOptions {
  delay?: number;
  limit?: number;
  minLength?: number;
  enabled?: boolean;
}

export function useProductSearch(
  keyword: string,
  {
    delay = 500,
    limit = 5,
    minLength = 2,
    enabled = true,
  }: UseProductSearchOptions = {}
) {
  const trimmedKeyword = keyword.trim();

  const debouncedKeyword = useDebounce(
    trimmedKeyword,
    delay
  );

  const [products, setProducts] = useState<
    SearchProduct[]
  >([]);

  const [total, setTotal] = useState(0);

  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const isValid =
    enabled && trimmedKeyword.length >= minLength;

  const isDebouncing =
    isValid && trimmedKeyword !== debouncedKeyword;

  useEffect(() => {
    if (
      !isValid ||
      trimmedKeyword !== debouncedKeyword
    ) {
      setProducts([]);
      setTotal(0);
      setIsLoading(false);
      setError(null);

      return;
    }

    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response =
          await searchService.searchProducts({
            keyword: debouncedKeyword,
            limit,
            signal: controller.signal,
          });

        if (controller.signal.aborted) return;

        setProducts(response.products);
        setTotal(response.total);
      } catch {
        if (controller.signal.aborted) return;

        setProducts([]);
        setTotal(0);
        setError("Đã xảy ra lỗi khi tìm kiếm");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void fetchProducts();

    return () => {
      controller.abort();
    };
  }, [
    debouncedKeyword,
    trimmedKeyword,
    isValid,
    limit,
  ]);

  return {
    products,
    total,
    isLoading: isLoading || isDebouncing,
    isDebouncing,
    error,
    isValid,
  };
}