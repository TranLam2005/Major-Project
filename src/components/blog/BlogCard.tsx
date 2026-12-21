import { Link } from "react-router-dom";

import BlogMeta from "./BlogMeta";

import { cn } from "@/lib/utils";

import { ROUTES } from "@/constants/routes";

import type { BlogPost } from "@/types/blog";

interface BlogCardProps {
  post: BlogPost;
  variant?: "horizontal" | "vertical" | "compact";
  className?: string;
}

function BlogCard({
  post,
  variant = "horizontal",
  className,
}: BlogCardProps) {
  const isCompact = variant === "compact";

  const isVertical = variant === "vertical";

  const detailPath = `${ROUTES.BLOG}/${post.slug}`;

  return (
    <article
      className={cn(
        "group min-w-0",

        variant === "horizontal" &&
          "flex flex-col gap-4 border-b border-gray-200 py-5 sm:flex-row",

        isVertical && "flex flex-col gap-3",

        isCompact &&
          "flex gap-3 border-b border-gray-100 py-3",

        className
      )}
    >
      {/* Hình ảnh */}
      <Link
        to={detailPath}
        className={cn(
          "block shrink-0 overflow-hidden",

          variant === "horizontal" &&
            "w-full sm:w-[240px]",

          isVertical && "w-full",

          isCompact && "w-[85px]"
        )}
      >
        <img
          src={post.thumbnail}
          alt={post.title}
          loading="lazy"
          className={cn(
            "w-full object-cover",
            "transition-transform duration-300",
            "group-hover:scale-105",

            isCompact
              ? "aspect-[4/3]"
              : "aspect-video"
          )}
        />
      </Link>

      {/* Thông tin */}
      <div className="min-w-0 flex-1 space-y-2">
        <h3
          className={cn(
            "font-medium text-[#333]",

            isCompact
              ? "line-clamp-3 text-sm leading-5"
              : "line-clamp-2 text-base leading-6"
          )}
        >
          <Link
            to={detailPath}
            className="transition-colors hover:text-brand"
          >
            {post.title}
          </Link>
        </h3>

        <BlogMeta
          publishedAt={post.publishedAt}
          author={isCompact ? undefined : post.author}
        />

        {!isCompact && (
          <p className="line-clamp-3 text-sm leading-6 text-gray-600">
            {post.summary}
          </p>
        )}
      </div>
    </article>
  );
}

export default BlogCard;