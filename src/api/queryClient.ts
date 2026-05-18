import { QueryClient } from '@tanstack/react-query';
import { NewsApiError } from '../api/newsApi';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      // Only retry once; API key errors shouldn't retry at all
      retry: (failureCount, error) => {
        if (error instanceof NewsApiError) {
          // Don't retry on auth errors or rate limiting
          if (error.statusCode === 401 || error.statusCode === 429) {
            return false;
          }
        }
        return failureCount < 1;
      },
      refetchOnWindowFocus: false,
    },
  },
});
