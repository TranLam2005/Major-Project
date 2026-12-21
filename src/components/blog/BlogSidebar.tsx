import BlogCategory from "./BlogCategory";
import FeaturedPosts from "./FeaturedPosts";

function BlogSidebar() {
  return (
    <aside className="flex w-full min-w-0 flex-col gap-6">
      <BlogCategory />

      <FeaturedPosts />
    </aside>
  );
}

export default BlogSidebar;