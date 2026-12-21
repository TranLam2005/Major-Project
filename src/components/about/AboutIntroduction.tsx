import ArticleImage from "@/components/common/ArticleImage";

import { aboutData } from "@/data/about";

function AboutIntroduction() {
  const { introduction, image } = aboutData;

  return (
    <section className="space-y-4">
      <p className="text-justify">
        {introduction}
      </p>

      <ArticleImage
        src={image.src}
        alt={image.alt}
        caption={image.caption}
        width={450}
        height={600}
        priority
      />
    </section>
  );
}

export default AboutIntroduction;