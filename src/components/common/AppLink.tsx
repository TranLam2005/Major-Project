import type { ReactNode } from "react";

import { Link } from "react-router-dom";

import { ROUTES } from "@/constants/routes";

interface AppLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

const internalRoutes: Record<string, string> = {
  "/": ROUTES.HOME,

  "/gioi-thieu-ve-parfumerie": ROUTES.ABOUT,

  "/cart": ROUTES.CART,

  "/search": ROUTES.SEARCH,

  "/account/login": ROUTES.AUTH.LOGIN,

  "/account/register": ROUTES.AUTH.REGISTER,

  "/lien-he": ROUTES.CONTACT,

  "/blog": ROUTES.BLOG,
};

function AppLink({
  href,
  children,
  className,
  onClick,
}: AppLinkProps) {
  const url = new URL(href, "https://parfumerie.vn");

  const isParfumerie =
    url.hostname === "parfumerie.vn" ||
    url.hostname === "www.parfumerie.vn";

  const internalPath = isParfumerie
    ? internalRoutes[url.pathname]
    : undefined;

  if (internalPath) {
    return (
      <Link
        to={`${internalPath}${url.search}${url.hash}`}
        className={className}
        onClick={onClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={className}
      onClick={onClick}
    >
      {children}
    </a>
  );
}

export default AppLink;