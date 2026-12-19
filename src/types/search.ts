export interface SearchProduct {
  id: string;
  name: string;
  image: string;
  price: string;
  slug: string;
}

export interface SearchResponse {
  products: SearchProduct[];
  total: number;
}

export interface SearchParams {
  keyword: string;
  limit?: number;
  signal?: AbortSignal;
}