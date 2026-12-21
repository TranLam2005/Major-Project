import BlogCard from "./BlogCard";

import { blogService } from "@/services/blogService";

function FeaturedPosts() {
  const featuredPosts =
    blogService.getFeaturedBlogs(3);

  if (featuredPosts.length === 0) {
    return null;
  }

  return (
    <section className="border border-gray-200">
      <h2
        className="
          bg-brand
          px-4 py-3
          text-sm font-semibold
          uppercase text-white
        "
      >
        Nổi bật
      </h2>

      <div className="px-3">
        {featuredPosts.map((post) => (
          <BlogCard
            key={post.id}
            post={post}
            variant="compact"
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedPosts;