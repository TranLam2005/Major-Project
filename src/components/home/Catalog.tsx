import { categories, Product } from "@/data";
import { useState } from "react";
import CategorySection from "./CategorySection";
import QuickView from "../product/QuickView";

export default function Catalog() {
  const [selected, set] = useState<Product | null>(null);
  return (
    <>
      {categories.map((c) => (
        <CategorySection key={c.url} category={c} onSelect={set} />
      ))}
      {selected && <QuickView product={selected} close={() => set(null)} />}
    </>
  );
}
