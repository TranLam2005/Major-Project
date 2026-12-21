import { useState } from "react";

import { ImageOff } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";

import { cn } from "@/lib/utils";

interface ArticleImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

function ArticleImage({
  src,
  alt,
  caption,
  className,
  width,
  height,
  priority = false,
}: ArticleImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  const [hasError, setHasError] = useState(false);

  return (
    <figure className="my-5 flex flex-col items-center">
      <div
        className={cn(
          "relative w-full overflow-hidden",
          className
        )}
        style={{
          maxWidth: width,
          aspectRatio:
            width && height
              ? `${width} / ${height}`
              : undefined,
        }}
      >
        {!isLoaded && !hasError && (
          <Skeleton className="absolute inset-0 size-full rounded-none" />
        )}

        {hasError ? (
          <div
            className="
              flex
              min-h-60
              flex-col
              items-center
              justify-center
              gap-3
              bg-gray-50
              text-gray-400
            "
          >
            <ImageOff
              size={48}
              strokeWidth={1.5}
            />

            <span className="text-sm">
              Không thể tải hình ảnh
            </span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? "eager" : "lazy"}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={cn(
              "block h-auto w-full object-contain",
              "transition-opacity duration-300",
              isLoaded ? "opacity-100" : "opacity-0"
            )}
          />
        )}
      </div>

      {caption && (
        <figcaption
          className="
            mt-3
            text-center
            text-sm
            leading-6
            text-[#42495b]
          "
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export default ArticleImage;