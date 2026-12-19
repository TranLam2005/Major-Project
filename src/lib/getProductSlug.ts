export function getProductSlug(url: string): string {
  return (
    new URL(url, window.location.origin)
      .pathname
      .split("/")
      .filter(Boolean)
      .pop() ?? ""
  );
}