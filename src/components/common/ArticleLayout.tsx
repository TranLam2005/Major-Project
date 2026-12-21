import { useEffect } from "react";
import type { ReactNode } from "react";

import AppBreadcrumb from "./AppBreadcrumb";

import { cn } from "@/lib/utils";

interface ArticleLayoutProps {
  title: string;
  breadcrumbTitle?: string;
  children: ReactNode;
  className?: string;
}

function ArticleLayout({
  title,
  breadcrumbTitle,
  children,
  className,
}: ArticleLayoutProps) {
  useEffect(() => {
    const previousTitle = document.title;

    document.title = `${title} | Parfumerie.vn`;

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return (
    <>
      <AppBreadcrumb
        items={[
          {
            label: breadcrumbTitle ?? title,
          },
        ]}
      />

      <section className="wrap">
        <article
          className={cn(
            "mb-8 mt-5",
            "bg-white",
            "md:px-[15px]",
            className
          )}
        >
          {/* Tiêu đề trang */}
          <header className="mb-5">
            <h1
              className="
                text-lg
                font-medium
                uppercase
                leading-7
                text-[#323c3f]
                md:text-xl
                md:leading-8
              "
            >
              {title}
            </h1>
          </header>

          {/* Nội dung bài viết */}
          <div
            className="
              space-y-4
              text-[16px]
              leading-[1.7]
              text-[#42495b]
              [font-family:Tahoma,Geneva,sans-serif]
            "
          >
            {children}
          </div>
        </article>
      </section>
    </>
  );
}

export default ArticleLayout;