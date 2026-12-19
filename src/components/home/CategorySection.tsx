import { Category, Product } from "@/data";
import Carousel from "../common/Carousel";
import ProductCard from "../product/ProductCard";


type Select = { onSelect: (p: Product) => void };
export default function CategorySection({
  category: c,
  onSelect,
}: { category: Category } & Select) {
  return (
    <section className="border border-neutral-200 my-1.5 md:my-[15px]">
      <h2 className="bg-brand text-white uppercase font-bold text-[15px] px-2.5 leading-10">
        <a className="hover:!text-yellow-100" href={c.url}>
          {c.name}
        </a>
      </h2>
      <a href={c.url}>
        <img
          className="w-full aspect-[1055/250]"
          loading="lazy"
          src={c.banner}
          alt={c.name}
        />
      </a>
      <Carousel
        label={c.name}
        items={c.products}
        columns="auto-cols-[50%] min-[560px]:auto-cols-[33.333333%] md:auto-cols-[25%] lg:auto-cols-[20%]"
        render={(p) => <ProductCard product={p} onSelect={onSelect} />}
      />
    </section>
  );
}
