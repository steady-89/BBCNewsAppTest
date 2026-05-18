import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import ArticlesScreen from './Articles';
import { useArticles } from '../../hooks/useArticles';
import { DOMAINS } from '../../constants/domains';
import { NewsApiError } from '../../api/newsApi';
import TestWrapper from '../../test/TestWrapper';
import { mockNavigate } from '../../test/jest.setup';

jest.mock('../../hooks/useArticles');

jest.mock('@shopify/flash-list', () => ({
  FlashList: ({ data, renderItem, ListFooterComponent, testID }: any) => {
    const { View } = require('react-native');
    return (
      <View testID={testID ?? 'flash-list'}>
        {data.map((item: any, index: number) => renderItem({ item, index }))}
        {ListFooterComponent}
      </View>
    );
  },
}));

const mockUseArticles = useArticles as jest.MockedFunction<typeof useArticles>;

const mockRoute = {
  params: {
    selectedDomains: [DOMAINS[0], DOMAINS[1]],
  },
} as any;

const baseHookResult = {
  articles: [],
  totalResults: 0,
  isLoading: false,
  isLoadingMore: false,
  isError: false,
  error: null,
  hasMore: false,
  fetchMore: jest.fn(),
  refetch: jest.fn(),
};

const mockArticle = {
  source: { id: 'bbc', name: 'BBC' },
  author: 'Author',
  title: 'Test Article Title',
  description: 'Test description',
  url: 'https://bbc.com/test',
  urlToImage: null,
  publishedAt: '2024-01-15T10:00:00Z',
  content: null,
};

const renderScreen = () =>
  render(<ArticlesScreen route={mockRoute} navigation={undefined as any} />, {
    wrapper: TestWrapper,
  });

describe('ArticlesScreen', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('loading state', () => {
    it('shows activity indicator while loading and does not show article list', () => {
      mockUseArticles.mockReturnValue({ ...baseHookResult, isLoading: true });
      renderScreen();
      expect(screen.getByTestId('activity-indicator')).toBeTruthy();
    });

    it('does not show article list while loading', () => {
      mockUseArticles.mockReturnValue({ ...baseHookResult, isLoading: true });
      renderScreen();
      expect(screen.queryByTestId('flash-list')).toBeNull();
    });
  });

  describe('error state', () => {
    it('shows error empty state when fetch fails', () => {
      mockUseArticles.mockReturnValue({
        ...baseHookResult,
        isError: true,
        error: new NewsApiError('Network connection failed'),
      });
      renderScreen();
      expect(screen.getByText('Failed to load articles.')).toBeTruthy();
    });

    it('shows NewsApiError message in subtitle', () => {
      mockUseArticles.mockReturnValue({
        ...baseHookResult,
        isError: true,
        error: new NewsApiError('Your API key is invalid.'),
      });
      renderScreen();
      expect(screen.getByText('Your API key is invalid.')).toBeTruthy();
    });

    it('shows fallback message for non-NewsApiError', () => {
      mockUseArticles.mockReturnValue({
        ...baseHookResult,
        isError: true,
        error: new Error('Unknown error'),
      });
      renderScreen();
      expect(
        screen.getByText('Please check your network connection and try again.'),
      ).toBeTruthy();
    });

    it('calls refetch when Try Again is pressed', () => {
      const mockRefetch = jest.fn();
      mockUseArticles.mockReturnValue({
        ...baseHookResult,
        isError: true,
        error: new NewsApiError('Something went wrong'),
        refetch: mockRefetch,
      });

      renderScreen();
      fireEvent.press(screen.getByRole('button', { name: 'Try Again' }));
      expect(mockRefetch).toHaveBeenCalledTimes(1);
    });
  });

  describe('empty state', () => {
    it('shows empty state when no articles are returned', () => {
      mockUseArticles.mockReturnValue(baseHookResult);
      renderScreen();
      expect(screen.getByText('No articles found')).toBeTruthy();
    });

    it('calls refetch when Try again later is pressed', () => {
      const mockRefetch = jest.fn();
      mockUseArticles.mockReturnValue({
        ...baseHookResult,
        refetch: mockRefetch,
      });

      renderScreen();
      fireEvent.press(screen.getByRole('button', { name: 'Try again later' }));
      expect(mockRefetch).toHaveBeenCalledTimes(1);
    });
  });

  describe('articles list', () => {
    it('renders articles when data is available', () => {
      mockUseArticles.mockReturnValue({
        ...baseHookResult,
        articles: [mockArticle],
      });

      renderScreen();
      expect(screen.getByText('Test Article Title')).toBeTruthy();
    });
  });

  describe('sort controls', () => {
    it('renders sort options', () => {
      mockUseArticles.mockReturnValue({
        ...baseHookResult,
        articles: [mockArticle],
      });
      renderScreen();
      expect(screen.getByText('Latest')).toBeTruthy();
      expect(screen.getByText('Popular')).toBeTruthy();
    });

    it('calls useArticles with popularity when Popular is pressed', () => {
      mockUseArticles.mockReturnValue({
        ...baseHookResult,
        articles: [mockArticle],
      });
      renderScreen();
      fireEvent.press(screen.getByLabelText('Sort by Popular'));
      expect(mockUseArticles).toHaveBeenCalledWith(
        expect.objectContaining({ sortBy: 'popularity' }),
      );
    });

    it('calls useArticles with publishedAt by default', () => {
      mockUseArticles.mockReturnValue({
        ...baseHookResult,
        articles: [mockArticle],
      });
      renderScreen();
      expect(mockUseArticles).toHaveBeenCalledWith(
        expect.objectContaining({ sortBy: 'publishedAt' }),
      );
    });
  });

  describe('navigation', () => {
    it('navigates to ArticleWebView when article is pressed', () => {
      mockUseArticles.mockReturnValue({
        ...baseHookResult,
        articles: [mockArticle],
      });
      renderScreen();
      fireEvent.press(
        screen.getByRole('button', { name: /Test Article Title/i }),
      );
      expect(mockNavigate).toHaveBeenCalledWith('Article', {
        url: mockArticle.url,
        title: mockArticle.title,
      });
    });
  });
});
