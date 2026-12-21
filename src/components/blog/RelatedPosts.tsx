import BlogCard from "./BlogCard";

import { blogService } from "@/services/blogService";

interface RelatedPostsProps {
  slug: string;
}

function RelatedPosts({
  slug,
}: RelatedPostsProps) {
  const posts = blogService.getRelatedBlogs(slug, 3);

  if (!posts.length) return null;

  return (
    <section className="mt-10">
      <h2
        className="
          mb-5
          border-b-2
          border-brand
          pb-3
          text-lg
          font-semibold
          uppercase
          text-[#333]
        "
      >
        Bài viết liên quan
      </h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard
            key={post.id}
            post={post}
            variant="vertical"
          />
        ))}
      </div>
    </section>
  );
}

export default RelatedPosts;