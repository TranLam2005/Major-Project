import { Fragment } from "react";
import { Link } from "react-router-dom";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { ROUTES } from "@/constants/routes";

interface AppBreadcrumbItem {
  label: string;
  path?: string;
}

interface AppBreadcrumbProps {
  items: AppBreadcrumbItem[];
}

function AppBreadcrumb({ items }: AppBreadcrumbProps) {
  return (
    <div className="w-full bg-[#f9f9f9]">
      <div className="wrap">
        <Breadcrumb className="py-[10px]">
          <BreadcrumbList className="gap-2 text-sm sm:gap-2">
            {/* Trang chủ */}
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link
                  to={ROUTES.HOME}
                  className="text-[#333] transition-colors hover:text-brand"
                >
                  Trang chủ
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>

            {/* Các cấp breadcrumb */}
            {items.map((item, index) => {
              const isLast = index === items.length - 1;

              return (
                <Fragment key={`${item.label}-${index}`}>
                  <BreadcrumbSeparator className="text-gray-400" />

                  <BreadcrumbItem>
                    {!isLast && item.path ? (
                      <BreadcrumbLink asChild>
                        <Link
                          to={item.path}
                          className="text-[#333] hover:text-brand"
                        >
                          {item.label}
                        </Link>
                      </BreadcrumbLink>
                    ) : (
                      <BreadcrumbPage className="font-medium text-brand">
                        {item.label}
                      </BreadcrumbPage>
                    )}
                  </BreadcrumbItem>
                </Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );
}

export default AppBreadcrumb;