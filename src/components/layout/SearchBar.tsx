import { useState } from "react";
import { Search } from "lucide-react";
import { products, shop } from "@/data";

const normalize = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replaceAll("đ", "d");
export default function SearchBar() {
  const [query, setQuery] = useState("");
  const key = normalize(query.trim());
  const hits = key
    ? products.filter((p) => normalize(p.name).includes(key))
    : [];
  return (
    <form
      role="search"
      action={shop + "/search"}
      className="group relative order-last col-span-3 lg:order-first lg:col-span-1 lg:max-w-[250px] text-gray-700"
      onKeyDown={(e) => {
        if (e.key === "Escape") setQuery("");
      }}
    >
      <input
        className="w-full bg-white h-10 rounded-[3px] pl-3 pr-10"
        type="search"
        name="query"
        autoComplete="off"
        placeholder="Tìm kiếm sản phẩm..."
        aria-label="Tìm kiếm sản phẩm"
        required
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        className="absolute top-0 right-0 grid place-items-center size-10 text-neutral-500"
        aria-label="Tìm kiếm"
      >
        <Search size={17} />
      </button>
      {key && (
        <div className="hidden group-focus-within:block absolute z-50 bg-white shadow-lg w-full min-w-full max-h-72 overflow-auto lg:w-85">
          {hits.slice(0, 8).map((p) => (
            <a
              key={p.url}
              href={p.url}
              className="flex gap-2 p-2 border-b border-gray-100 hover:bg-stone-50"
            >
              <img width="50" height="50" src={p.image} alt="" />
              <span>
                {p.name}
                <small className="block text-brand">{p.price}</small>
              </span>
            </a>
          ))}
          <button className="p-3 text-brand">
            {hits.length ? "Xem tất cả kết quả" : "Tìm thêm trên Parfumerie.vn"}
          </button>
        </div>
      )}
    </form>
  );
}
