import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
} from "@/components/ui/pagination";

import { Button } from "@/components/ui/button";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface AppPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function AppPagination({
  currentPage,
  totalPages,
  onPageChange,
}: AppPaginationProps) {
  if (totalPages <= 1) return null;

  const getPages = (): (number | string)[] => {
    if (totalPages <= 5) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    const pages: (number | string)[] = [1];

    const start = Math.max(2, currentPage - 1);

    const end = Math.min(
      totalPages - 1,
      currentPage + 1
    );

    if (start > 2) {
      pages.push("start-ellipsis");
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages - 1) {
      pages.push("end-ellipsis");
    }

    pages.push(totalPages);

    return pages;
  };

  return (
    <Pagination className="mt-7 justify-center md:justify-end">
      <PaginationContent className="gap-1">
        <PaginationItem>
          <Button
            variant="outline"
            size="icon"
            disabled={currentPage === 1}
            onClick={() =>
              onPageChange(currentPage - 1)
            }
            aria-label="Trang trước"
            className="size-9 rounded-sm"
          >
            <ChevronLeft size={16} />
          </Button>
        </PaginationItem>

        {getPages().map((page) => (
          <PaginationItem key={page}>
            {typeof page === "number" ? (
              <Button
                variant="outline"
                size="icon"
                aria-current={
                  page === currentPage
                    ? "page"
                    : undefined
                }
                onClick={() => onPageChange(page)}
                className={cn(
                  "size-9 rounded-sm",
                  "shadow-none",

                  page === currentPage
                    ? "border-brand bg-brand text-white hover:bg-brand hover:text-white"
                    : "hover:border-brand hover:text-brand"
                )}
              >
                {page}
              </Button>
            ) : (
              <PaginationEllipsis />
            )}
          </PaginationItem>
        ))}

        <PaginationItem>
          <Button
            variant="outline"
            size="icon"
            disabled={currentPage === totalPages}
            onClick={() =>
              onPageChange(currentPage + 1)
            }
            aria-label="Trang tiếp theo"
            className="size-9 rounded-sm"
          >
            <ChevronRight size={16} />
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export default AppPagination;