import ArticleImage from "@/components/common/ArticleImage";

import type { BlogSection } from "@/types/blog";

interface BlogContentProps {
  sections: BlogSection[];
}

function BlogContent({
  sections,
}: BlogContentProps) {
  return (
    <div
      className="
        space-y-6
        break-words
        text-base
        leading-7
        text-[#42495b]
        [font-family:'Trebuchet_MS',Helvetica,sans-serif]
      "
    >
      {sections.map((section, index) => (
        <section
          key={index}
          className="space-y-4"
        >
          {section.heading && (
            <h2 className="text-lg font-bold leading-7 text-[#333]">
              {section.heading}
            </h2>
          )}

          {section.paragraphs?.map(
            (paragraph, paragraphIndex) => (
              <p
                key={paragraphIndex}
                className="text-justify"
              >
                {paragraph}
              </p>
            )
          )}

          {section.image && (
            <ArticleImage
              key={section.image}
              src={section.image}
              alt={
                section.heading ??
                "Hình ảnh bài viết"
              }
              caption={section.imageCaption}
              width={800}
            />
          )}
        </section>
      ))}
    </div>
  );
}

export default BlogContent;