import { useMemo } from "react";

import { useSearchParams } from "react-router-dom";

import { blogService } from "@/services/blogService";

export function useBlogs(limit = 3) {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const rawPage = Number(
    searchParams.get("page") ?? 1
  );

  const page =
    Number.isInteger(rawPage) && rawPage > 0
      ? rawPage
      : 1;

  const data = useMemo(() => {
    return blogService.getBlogs({
      page,
      limit,
    });
  }, [page, limit]);

  const handlePageChange = (newPage: number) => {
    if (
      newPage < 1 ||
      newPage > data.totalPages
    ) {
      return;
    }

    const params = new URLSearchParams(searchParams);

    if (newPage === 1) {
      params.delete("page");
    } else {
      params.set("page", String(newPage));
    }

    setSearchParams(params);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return {
    ...data,
    handlePageChange,
  };
}