import { Link } from "react-router-dom";

import { Lightbulb } from "lucide-react";

import { aboutData } from "@/data/about";
import { ROUTES } from "@/constants/routes";

function AboutStory() {
  const { story } = aboutData;

  return (
    <section className="space-y-4">
      {/* Tiêu đề */}
      <h2 className="text-base font-bold">
        {story.title}
      </h2>

      {/* Nội dung */}
      <p className="text-justify">
        Điều gì khiến bạn lựa chọn một{" "}

        <Link
          to={ROUTES.HOME}
          className="
            text-[#16a085]
            transition-colors
            hover:text-brand
            hover:underline
          "
        >
          cửa hàng nước hoa chính hãng
        </Link>

        ? {story.description}
      </p>

      {/* Danh sách cảm xúc */}
      <ul className="space-y-1">
        {story.emotions.map((emotion) => (
          <li
            key={emotion}
            className="flex items-start gap-2"
          >
            <Lightbulb
              size={17}
              strokeWidth={1.8}
              className="
                mt-[5px]
                shrink-0
                fill-yellow-200
                text-yellow-600
              "
            />

            <span className="text-justify">
              {emotion}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AboutStory;