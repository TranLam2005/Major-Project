import home from "./home.json";
export const { logo, slides, menu, categories, news, footer, contacts } = home;
export type Category = (typeof categories)[number];
export type Product = Category["products"][number];
export const products = Array.from(
  new Map(
    categories.flatMap((c) => c.products).map((p) => [p.url, p]),
  ).values(),
);
export const shop = "https://parfumerie.vn";
