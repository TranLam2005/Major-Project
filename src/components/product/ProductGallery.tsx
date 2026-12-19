import { useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  productName: string;
  fallbackImage: string;
}

function ProductGallery({
  images,
  productName,
  fallbackImage,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const gallery = images.length
    ? images
    : [fallbackImage];

  const activeImage = gallery[activeIndex];

  const handlePrevious = () => {
    setActiveIndex(
      (prev) => (prev - 1 + gallery.length) % gallery.length
    );
  };

  const handleNext = () => {
    setActiveIndex(
      (prev) => (prev + 1) % gallery.length
    );
  };

  return (
    <div className="min-w-0 space-y-4">
      {/* Ảnh chính */}
      <div className="group relative aspect-square overflow-hidden bg-white">
        <img
          src={activeImage}
          alt={productName}
          onError={(event) => {
            const img = event.currentTarget;

            if (img.getAttribute("src") !== fallbackImage) {
              img.src = fallbackImage;
            }
          }}
          className="
            size-full
            object-contain
            transition-transform
            duration-500
            group-hover:scale-105
          "
        />

        {/* Chuyển ảnh */}
        {gallery.length > 1 && (
          <>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Ảnh trước"
              onClick={handlePrevious}
              className="
                absolute left-2 top-1/2
                -translate-y-1/2
                rounded-full bg-white
                shadow-md
              "
            >
              <ChevronLeft />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Ảnh tiếp theo"
              onClick={handleNext}
              className="
                absolute right-2 top-1/2
                -translate-y-1/2
                rounded-full bg-white
                shadow-md
              "
            >
              <ChevronRight />
            </Button>
          </>
        )}

        {/* Phóng to hình ảnh */}
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              aria-label="Phóng to hình ảnh"
              className="
                absolute bottom-3 right-3
                rounded-full bg-white
                shadow-md
              "
            >
              <ZoomIn size={20} />
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-[95vw] sm:max-w-3xl">
            <DialogTitle className="sr-only">
              {productName}
            </DialogTitle>

            <img
              src={activeImage}
              alt={productName}
              className="max-h-[80vh] w-full object-contain"
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Danh sách thumbnail */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {gallery.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Xem ảnh ${index + 1}`}
            aria-pressed={activeIndex === index}
            className={cn(
              "size-[76px] shrink-0 border bg-white p-1",
              "transition-colors hover:border-brand",
              activeIndex === index
                ? "border-brand"
                : "border-gray-200"
            )}
          >
            <img
              src={image}
              alt={`${productName} ${index + 1}`}
              loading="lazy"
              className="size-full object-contain"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProductGallery;