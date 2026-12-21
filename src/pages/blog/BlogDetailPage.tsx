import {
  Link,
  useParams,
} from "react-router-dom";

import {
  ArrowLeft,
  CalendarDays,
  UserRound,
  FileX,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Separator } from "@/components/ui/separator";

import BlogContent from "@/components/blog/BlogContent";

import RelatedPosts from "@/components/blog/RelatedPosts";

import { blogs } from "@/data/blogs";

import { ROUTES } from "@/constants/routes";

function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();

  const post = blogs.find(
    (item) => item.slug === slug
  );

  // Không tìm thấy bài viết
  if (!post) {
    return (
      <div className="flex flex-col items-center gap-5 py-20">
        <FileX
          size={72}
          strokeWidth={1}
          className="text-gray-300"
        />

        <h1 className="text-xl font-semibold">
          Không tìm thấy bài viết
        </h1>

        <p className="text-sm text-gray-500">
          Bài viết không tồn tại hoặc đã bị xóa.
        </p>

        <Button
          asChild
          className="bg-brand hover:bg-brand/90"
        >
          <Link
            to={ROUTES.BLOG}
            className="hover:!text-white"
          >
            Quay lại Blog
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <article
      key={post.slug}
      className="min-w-0 break-words"
    >
      {/* Tiêu đề */}
      <h1
        className="
          text-xl
          font-semibold
          leading-8
          text-[#333]
          md:text-2xl
          md:leading-9
        "
      >
        {post.title}
      </h1>

      {/* Thông tin tác giả */}
      <div
        className="
          my-4
          flex
          flex-wrap
          items-center
          gap-4
          text-sm
          text-gray-500
        "
      >
        <div className="flex items-center gap-2">
          <CalendarDays size={15} />

          <span>{post.publishedAt}</span>
        </div>

        <div className="flex items-center gap-2">
          <UserRound size={15} />

          <span>{post.author}</span>
        </div>
      </div>

      <Separator />

      {/* Đoạn mở đầu */}
      <p
        className="
          my-5
          text-justify
          text-base
          font-medium
          leading-7
          text-[#42495b]
        "
      >
        {post.summary}
      </p>

      {/* Ảnh đại diện */}
      <figure className="my-6">
        <img
          src={post.thumbnail.replace(/^\.\//, "/")}
          alt={post.title}
          className="
            mx-auto
            block
            h-auto
            max-h-[480px]
            w-full
            object-contain
          "
        />
      </figure>

      {/* Nội dung bài viết */}
      {post.content?.length > 0 ? (
        <BlogContent sections={post.content} />
      ) : (
        <p className="py-5 text-sm text-gray-500">
          Bài viết này hiện chỉ có phần tóm tắt.
        </p>
      )}

      {/* Quay lại danh sách */}
      <div className="mt-8">
        <Link
          to={ROUTES.BLOG}
          className="
            inline-flex
            items-center
            gap-2
            text-sm
            font-medium
            text-brand
            hover:underline
          "
        >
          <ArrowLeft size={16} />

          Quay lại Blog
        </Link>
      </div>

      <Separator className="my-8" />

      {/* Bài viết liên quan */}
      <RelatedPosts slug={post.slug} />
    </article>
  );
}

export default BlogDetailPage;