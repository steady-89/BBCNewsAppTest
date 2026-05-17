import { fetchArticles, NewsApiError } from './newsApi';

const mockArticle = {
  source: { id: 'bbc', name: 'BBC' },
  author: 'Author',
  title: 'Test Article',
  description: 'Test description',
  url: 'https://bbc.com/test',
  urlToImage: null,
  publishedAt: '2024-01-15T10:00:00Z',
  content: 'Test content',
};

const mockSuccessResponse = {
  status: 'ok',
  totalResults: 1,
  articles: [mockArticle],
};

const mockFetch = jest.fn();
global.fetch = mockFetch;

const mockFetchSuccess = (body: unknown = mockSuccessResponse, ok = true) => {
  mockFetch.mockResolvedValueOnce({
    ok,
    status: ok ? 200 : 400,
    json: async () => body,
  });
};

const defaultParams = {
  domains: ['bbc.com'],
  sortBy: 'publishedAt' as const,
  page: 1,
};

describe('fetchArticles', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('successful requests', () => {
    it('returns articles on a successful response', async () => {
      mockFetchSuccess();
      const result = await fetchArticles(defaultParams);

      expect(result.articles).toHaveLength(1);
      expect(result.articles[0].title).toBe('Test Article');
    });

    it('returns totalResults from the response', async () => {
      mockFetchSuccess({ ...mockSuccessResponse, totalResults: 50 });
      const result = await fetchArticles(defaultParams);

      expect(result.totalResults).toBe(50);
    });

    it('includes correct query params in the request url', async () => {
      mockFetchSuccess();
      await fetchArticles({
        domains: ['bbc.com', 'ign.com'],
        sortBy: 'popularity',
        page: 2,
        pageSize: 25,
      });

      const calledUrl = mockFetch.mock.calls[0][0] as string;
      expect(calledUrl).toContain('domains=bbc.com%2Cign.com');
      expect(calledUrl).toContain('sortBy=popularity');
      expect(calledUrl).toContain('page=2');
      expect(calledUrl).toContain('pageSize=25');
      expect(calledUrl).toContain('language=en');
    });
  });

  describe('validation', () => {
    it('throws NewsApiError when no domains are provided', async () => {
      await expect(
        fetchArticles({ ...defaultParams, domains: [] }),
      ).rejects.toThrow(NewsApiError);
    });
  });

  describe('error handling', () => {
    it('throws NewsApiError on a non-ok response', async () => {
      mockFetchSuccess(
        {
          status: 'error',
          message: 'Your API key is invalid.',
          code: 'apiKeyInvalid',
        },
        false,
      );

      await expect(fetchArticles(defaultParams)).rejects.toThrow(NewsApiError);
    });

    it('throws a connection error when fetch rejects', async () => {
      mockFetch.mockRejectedValueOnce(new Error('Network request failed'));
      await expect(fetchArticles(defaultParams)).rejects.toThrow(
        'Unable to reach the news service. Please check your connection.',
      );
    });

    it('uses fallback message when API error has no message', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({ status: 'error' }),
      });
      await expect(fetchArticles(defaultParams)).rejects.toThrow(
        'An unexpected error occurred.',
      );
    });
  });
});
