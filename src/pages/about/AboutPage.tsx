import ArticleLayout from "@/components/common/ArticleLayout";

import AboutIntroduction from "@/components/about/AboutIntroduction";
import AboutStory from "@/components/about/AboutStory";
import AboutCommitments from "@/components/about/AboutCommitments";

import { aboutData } from "@/data/about";

function AboutPage() {
  return (
    <ArticleLayout title={aboutData.title}>
      <AboutIntroduction />

      <AboutStory />

      <AboutCommitments />
    </ArticleLayout>
  );
}

export default AboutPage;