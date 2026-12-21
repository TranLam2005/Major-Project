import { cn } from "@/lib/utils";

interface BlogMetaProps {
  author?: string;
  publishedAt: string;
  className?: string;
}

function BlogMeta({
  author,
  publishedAt,
  className,
}: BlogMetaProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1",
        "text-xs text-[#999]",
        className
      )}
    >
      <span>{publishedAt}</span>

      {author && (
        <>
          <span>-</span>

          <span>{author}</span>
        </>
      )}
    </div>
  );
}

export default BlogMeta;