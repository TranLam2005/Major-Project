import { Skeleton } from "@/components/ui/skeleton";

interface SearchSkeletonProps {
  count?: number;
}

function SearchSkeleton({
  count = 3,
}: SearchSkeletonProps) {
  return (
    <div className="divide-y divide-gray-100">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 p-3"
        >
          <Skeleton className="size-16 shrink-0 rounded-md" />

          <div className="flex-1 space-y-3">
            <Skeleton className="h-4 w-4/5" />

            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default SearchSkeleton;