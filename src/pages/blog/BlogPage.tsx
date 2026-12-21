import BlogCard from "@/components/blog/BlogCard";

import AppPagination from "@/components/common/AppPagination";

import { useBlogs } from "@/hooks/useBlogs";

function BlogPage() {
  const {
    posts,
    currentPage,
    totalPages,
    handlePageChange,
  } = useBlogs(3);

  return (
    <section>
      <h1
        className="
          border-b
          border-gray-200
          pb-3
          text-xl
          font-medium
          uppercase
          text-[#333]
        "
      >
        Blog
      </h1>

      {posts.length > 0 ? (
        <>
          <div>
            {posts.map((post) => (
              <BlogCard
                key={post.id}
                post={post}
                variant="horizontal"
              />
            ))}
          </div>

          <AppPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      ) : (
        <div className="py-16 text-center text-gray-500">
          Chưa có bài viết nào.
        </div>
      )}
    </section>
  );
}

export default BlogPage;