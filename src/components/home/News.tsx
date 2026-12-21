import { Link } from "react-router-dom";

import Carousel from "@/components/common/Carousel";

import BlogCard from "@/components/blog/BlogCard";

import { blogs } from "@/data/blogs";

import { ROUTES } from "@/constants/routes";

function News() {
  const articles = blogs.map((post) => ({
    ...post,
    url: `${ROUTES.BLOG}/${post.slug}`,
  }));

  return (
    <section className="my-8">
      <h2 className="mb-7 text-center text-xl text-black">
        <Link
          to={ROUTES.BLOG}
          className="border-b-2 border-brand pb-2"
        >
          THÔNG TIN
        </Link>
      </h2>

      <Carousel
        label="Bài viết"
        items={articles}
        columns="
          auto-cols-[100%]
          md:auto-cols-[50%]
          lg:auto-cols-[33.333333%]
        "
        render={(post) => (
          <BlogCard
            post={post}
            variant="vertical"
            className="mx-3"
          />
        )}
      />
    </section>
  );
}

export default News;