import { products } from "@/data";

import { normalizeText } from "@/lib/normalizeText";

import type {
  SearchParams,
  SearchResponse,
} from "@/types/search";

function simulateLatency(
  delay: number,
  signal?: AbortSignal
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }

    const onAbort = () => {
      window.clearTimeout(timer);

      reject(new DOMException("Aborted", "AbortError"));
    };

    const timer = window.setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, delay);

    signal?.addEventListener("abort", onAbort, {
      once: true,
    });
  });
}

export const searchService = {
  async searchProducts({
    keyword,
    limit = 5,
    signal,
  }: SearchParams): Promise<SearchResponse> {
    await simulateLatency(300, signal);

    const normalizedKeyword = normalizeText(keyword);

    if (!normalizedKeyword) {
      return {
        products: [],
        total: 0,
      };
    }

    const keywords = normalizedKeyword.split(/\s+/);

    const results = products.filter((product) => {
      const name = normalizeText(product.name);

      return keywords.every((word) =>
        name.includes(word)
      );
    });

    const mappedProducts = results.map((product) => ({
      id: product.url,
      name: product.name,
      image: product.image,
      price: product.price,
      slug:
        new URL(product.url, window.location.origin)
          .pathname
          .split("/")
          .filter(Boolean)
          .pop() ?? "",
    }));

    return {
      products: mappedProducts.slice(0, limit),
      total: mappedProducts.length,
    };
  },
};