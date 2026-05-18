import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchArticles } from '../api/newsApi';
import { SortBy, Article } from '../types';

const PAGE_SIZE = 25;

interface UseArticlesParams {
  domains: string[];
  sortBy: SortBy;
}

export function useArticles({ domains, sortBy }: UseArticlesParams) {
  const query = useInfiniteQuery({
    queryKey: ['articles', domains, sortBy],
    queryFn: ({ pageParam }) =>
      fetchArticles({ domains, sortBy, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.articles.length < PAGE_SIZE
        ? undefined
        : allPages.length + 1;
    },
    enabled: domains.length > 0,
  });

  const articles: Article[] =
    query.data?.pages.flatMap(page => page.articles) ?? [];

  return {
    articles,
    isLoading: query.isLoading,
    isLoadingMore: query.isFetchingNextPage,
    isError: query.isError,
    error: query.error,
    hasMore: query.hasNextPage,
    fetchMore: query.fetchNextPage,
    refetch: query.refetch,
  };
}
