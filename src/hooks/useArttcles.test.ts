import { renderHook, waitFor } from '@testing-library/react-native';
import { useArticles } from './useArticles';
import { fetchArticles } from '../api/newsApi';
import TestWrapper from '../test/TestWrapper';

jest.mock('../api/newsApi');
const mockFetchArticles = fetchArticles as jest.MockedFunction<
  typeof fetchArticles
>;

const makePage = (count: number, totalResults = 100) => ({
  status: 'ok' as const,
  totalResults,
  articles: Array.from({ length: count }, (_, i) => ({
    source: { id: 'bbc', name: 'BBC' },
    author: null,
    title: `Article ${i + 1}`,
    description: null,
    url: `https://bbc.com/${i + 1}`,
    urlToImage: null,
    publishedAt: '2024-01-15T10:00:00Z',
    content: null,
  })),
});

const defaultParams = {
  domains: ['bbc.com'],
  sortBy: 'publishedAt' as const,
};

describe('useArticles', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('initial state', () => {
    it('returns empty articles and isLoading true on mount', () => {
      mockFetchArticles.mockResolvedValue(makePage(25));
      const { result } = renderHook(() => useArticles(defaultParams), {
        wrapper: TestWrapper,
      });

      expect(result.current.articles).toEqual([]);
      expect(result.current.isLoading).toBe(true);
    });

    it('does not fetch when domains is empty', () => {
      const { result } = renderHook(
        () => useArticles({ ...defaultParams, domains: [] }),
        { wrapper: TestWrapper },
      );

      expect(mockFetchArticles).not.toHaveBeenCalled();
      expect(result.current.isLoading).toBe(false);
    });
  });

  describe('successful fetch', () => {
    it('returns articles after successful fetch', async () => {
      mockFetchArticles.mockResolvedValue(makePage(25));
      const { result } = renderHook(() => useArticles(defaultParams), {
        wrapper: TestWrapper,
      });

      await waitFor(() => expect(result.current.isLoading).toBe(false));
      expect(result.current.articles).toHaveLength(25);
    });

    it('flattens articles across multiple pages', async () => {
      mockFetchArticles
        .mockResolvedValueOnce(makePage(25))
        .mockResolvedValueOnce(makePage(25));

      const { result } = renderHook(() => useArticles(defaultParams), {
        wrapper: TestWrapper,
      });

      await waitFor(() => expect(result.current.isLoading).toBe(false));
      await waitFor(() => result.current.fetchMore());
      await waitFor(() => expect(result.current.articles).toHaveLength(50));
    });
  });

  describe('pagination', () => {
    it('hasMore is true when last page is full', async () => {
      mockFetchArticles.mockResolvedValue(makePage(25));
      const { result } = renderHook(() => useArticles(defaultParams), {
        wrapper: TestWrapper,
      });

      await waitFor(() => expect(result.current.hasMore).toBe(true));
    });

    it('hasMore is false when last page has fewer than 25 articles', async () => {
      mockFetchArticles.mockResolvedValue(makePage(10));
      const { result } = renderHook(() => useArticles(defaultParams), {
        wrapper: TestWrapper,
      });

      await waitFor(() => expect(result.current.hasMore).toBe(false));
    });

    it('hasMore is false when last page is empty', async () => {
      mockFetchArticles.mockResolvedValue(makePage(0));
      const { result } = renderHook(() => useArticles(defaultParams), {
        wrapper: TestWrapper,
      });

      await waitFor(() => expect(result.current.hasMore).toBe(false));
    });
  });

  describe('error state', () => {
    it('sets isError to true when fetch fails', async () => {
      mockFetchArticles.mockRejectedValue(new Error('Network error'));
      const { result } = renderHook(() => useArticles(defaultParams), {
        wrapper: TestWrapper,
      });
      await waitFor(() => expect(result.current.isError).toBe(true));
      expect(result.current.articles).toEqual([]);
    });
  });
});
