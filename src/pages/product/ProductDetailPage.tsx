import { useEffect } from "react";
import { Link } from "react-router-dom";

import { PackageX } from "lucide-react";

import { Button } from "@/components/ui/button";

import AppBreadcrumb from "@/components/common/AppBreadcrumb";

import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import ProductTabs from "@/components/product/ProductTabs";
import RelatedProducts from "@/components/product/RelatedProducts";

import { useProductDetail } from "@/hooks/useProductDetails";

import { ROUTES } from "@/constants/routes";

function ProductDetailPage() {
  const { product, relatedProducts } =
    useProductDetail();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    const previousTitle = document.title;

    if (product) {
      document.title = `${product.name} | Parfumerie`;
    }

    return () => {
      document.title = previousTitle;
    };
  }, [product]);

  if (!product) {
    return (
      <section className="wrap">
        <div className="flex flex-col items-center gap-5 py-24">
          <PackageX
            size={80}
            strokeWidth={1}
            className="text-gray-300"
          />

          <h1 className="text-xl font-semibold">
            Không tìm thấy sản phẩm
          </h1>

          <p className="text-center text-gray-500">
            Sản phẩm không tồn tại hoặc đã ngừng kinh doanh.
          </p>

          <Button asChild className="bg-brand">
            <Link
              to={ROUTES.HOME}
              className="hover:!text-white"
            >
              Quay lại trang chủ
            </Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <>
      <AppBreadcrumb
        items={[
          {
            label: `Nước hoa ${product.brand}`,
            path: `${ROUTES.SEARCH}?query=${encodeURIComponent(
              product.brand
            )}`,
          },
          {
            label: product.name,
          },
        ]}
      />

      <div className="wrap my-8" key={product.slug}>
        {/* Thông tin chính */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Bên trái */}
          <div className="min-w-0 lg:col-span-5">
            <ProductGallery
              images={product.images}
              productName={product.name}
              fallbackImage={product.image}
            />
          </div>

          {/* Bên phải */}
          <div className="min-w-0 lg:col-span-7">
            <ProductInfo product={product} />
          </div>
        </section>

        {/* Chi tiết sản phẩm */}
        <ProductTabs product={product} />

        {/* Sản phẩm liên quan */}
        <RelatedProducts products={relatedProducts} />
      </div>
    </>
  );
}

export default ProductDetailPage;