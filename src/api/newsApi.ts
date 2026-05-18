import { FetchArticlesParams, NewsApiResponse } from '../types';
import { Config } from 'react-native-config';

const BASE_URL = 'https://newsapi.org/v2';
const PAGE_SIZE = 25;

// Replace with your NewsAPI key or set via environment variable
const NEWS_API_KEY = Config.NEWS_API_KEY as string;

if (!NEWS_API_KEY) {
  throw new Error('NEWS_API_KEY is not set. Check your .env file.');
}

export class NewsApiError extends Error {
  constructor(
    message: string,
    public readonly code?: string,
    public readonly statusCode?: number,
  ) {
    super(message);
    this.name = 'NewsApiError';
  }
}

export async function fetchArticles({
  domains,
  sortBy,
  page,
  pageSize = PAGE_SIZE,
}: FetchArticlesParams): Promise<NewsApiResponse> {
  if (domains.length === 0) {
    throw new NewsApiError('At least one domain must be selected.');
  }

  const params = new URLSearchParams({
    language: 'en',
    sortBy,
    page: String(page),
    pageSize: String(pageSize),
    apiKey: NEWS_API_KEY,
  });

  const url = `${BASE_URL}/everything?domains=${domains.join(
    ',',
  )}&${params.toString()}`;

  try {
    const response = await fetch(url);
    const data: NewsApiResponse = await response.json();

    if (!response.ok || data.status === 'error') {
      if (response.status === 429) {
        // if we hit the rate limit, we can return an empty result set instead of throwing
        return { status: 'ok', totalResults: 0, articles: [] };
      }
      throw new NewsApiError(
        data.message ?? 'An unexpected error occurred.',
        data.code,
        response.status,
      );
    }

    return data;
  } catch (error) {
    if (error instanceof NewsApiError) {
      throw error;
    }
    throw new NewsApiError(
      'Unable to reach the news service. Please check your connection.',
    );
  }
}
