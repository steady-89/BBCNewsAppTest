export interface Domain {
  url: string;
  label: string;
  color: string;
}

export interface Article {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export type SortBy = 'publishedAt' | 'popularity' | 'relevancy';

export interface NewsApiResponse {
  status: 'ok' | 'error';
  totalResults: number;
  articles: Article[];
  code?: string;
  message?: string;
}

export interface FetchArticlesParams {
  domains: string[];
  sortBy: SortBy;
  page: number;
  pageSize?: number;
}
