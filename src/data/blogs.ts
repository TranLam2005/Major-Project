import { news } from "@/data";

import { blogContent } from "./blogContent";

import type { BlogPost } from "@/types/blog";

export function getBlogSlug(url: string): string {
  const parsedUrl = new URL(
    url,
    "https://parfumerie.vn"
  );

  return (
    parsedUrl.pathname
      .split("/")
      .filter(Boolean)
      .pop() ?? ""
  );
}

export const blogs: BlogPost[] = news.map(
  (item, index) => {
    const slug = getBlogSlug(item.url);

    const [author, publishedAt] = item.date
      .replace(/^Đăng bởi\s*/i, "")
      .split(" - ");

    return {
      id: slug,

      slug,

      title: item.name,

      thumbnail: item.image.replace(
        /^\.\/images\//,
        "/images/"
      ),

      author: author || "Parfumerie",

      publishedAt: publishedAt || "",

      summary: item.summary,

      content: blogContent[slug] ?? [],

      featured: index < 3,
    };
  }
);