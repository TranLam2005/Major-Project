export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  image?: string;
  imageCaption?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  thumbnail: string;
  author: string;
  publishedAt: string;
  summary: string;
  content: BlogSection[];
  featured: boolean;
}

export interface BlogResponse {
  posts: BlogPost[];
  total: number;
  totalPages: number;
  currentPage: number;
}

export interface BlogParams {
  page: number;
  limit: number;
}