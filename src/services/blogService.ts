import { blogs } from "@/data/blogs";

import type {
  BlogParams,
  BlogPost,
  BlogResponse,
} from "@/types/blog";

export const blogService = {
  // Lấy danh sách bài viết
  getBlogs({
    page = 1,
    limit = 3,
  }: BlogParams): BlogResponse {
    const total = blogs.length;

    const totalPages = Math.max(
      1,
      Math.ceil(total / limit)
    );

    const currentPage = Math.min(
      Math.max(page, 1),
      totalPages
    );

    const start = (currentPage - 1) * limit;

    const end = start + limit;

    return {
      posts: blogs.slice(start, end),
      total,
      totalPages,
      currentPage,
    };
  },

  // Lấy chi tiết bài viết
  getBlogBySlug(slug: string): BlogPost | null {
    return (
      blogs.find((blog) => blog.slug === slug) ?? null
    );
  },

  // Lấy bài viết nổi bật
  getFeaturedBlogs(limit = 3): BlogPost[] {
    return blogs
      .filter((blog) => blog.featured)
      .slice(0, limit);
  },

  // Lấy bài viết liên quan
  getRelatedBlogs(
    slug: string,
    limit = 3
  ): BlogPost[] {
    return blogs
      .filter((blog) => blog.slug !== slug)
      .slice(0, limit);
  },
};