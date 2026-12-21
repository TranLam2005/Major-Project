import { useEffect } from "react";

import {
  Outlet,
  useLocation,
  useParams,
} from "react-router-dom";

import AppBreadcrumb from "@/components/common/AppBreadcrumb";


import { blogs } from "@/data/blogs";

import { ROUTES } from "@/constants/routes";
import BlogSidebar from "@/components/blog/BlogSideBar";

function BlogLayout() {
  const { slug } = useParams<{ slug: string }>();

  const { pathname } = useLocation();

  const post = blogs.find(
    (item) => item.slug === slug
  );

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    const previousTitle = document.title;

    document.title = `${
      post?.title ?? "Blog"
    } | Parfumerie.vn`;

    return () => {
      document.title = previousTitle;
    };
  }, [pathname, post]);

  return (
    <>
      <AppBreadcrumb
        items={
          post
            ? [
                {
                  label: "Blog",
                  path: ROUTES.BLOG,
                },
                {
                  label: post.title,
                },
              ]
            : [
                {
                  label: "Blog",
                },
              ]
        }
      />

      <div className="wrap my-7">
        <div
          className="
            grid
            grid-cols-1
            items-start
            gap-[30px]
            lg:grid-cols-12
          "
        >
          {/* Sidebar */}
          <div
            className="
              order-2
              min-w-0
              lg:order-1
              lg:col-span-3
            "
          >
            <BlogSidebar />
          </div>

          {/* Nội dung danh sách hoặc chi tiết */}
          <div
            className="
              order-1
              min-w-0
              lg:order-2
              lg:col-span-9
            "
          >
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default BlogLayout;