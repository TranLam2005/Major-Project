import { news, shop } from "@/data";
import Carousel from "../common/Carousel";

export default function News() {
  return (
    <section className="my-7">
      <h2 className="text-center text-xl mb-6 text-black">
        <a className="border-b-2 border-brand pb-1" href={shop + "/blog"}>
          THÔNG TIN
        </a>
      </h2>
      <Carousel
        label="Bài viết"
        items={news}
        columns="auto-cols-[100%] md:auto-cols-[50%] lg:auto-cols-[33.333333%]"
        render={(n) => (
          <article className="mx-3">
            <a href={n.url}>
              <img
                className="aspect-video object-cover w-full"
                src={n.image}
                alt=""
                loading="lazy"
              />
              <h3 className="mt-3 text-base font-semibold">{n.name}</h3>
            </a>
            <p className="text-xs text-gray-500 my-2">{n.date}</p>
            <p>{n.summary}</p>
          </article>
        )}
      />
    </section>
  );
}
