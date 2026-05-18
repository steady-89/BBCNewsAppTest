import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import ArticleCard from './ArticleCard';
import { Article } from '../../types';
import TestWrapper from '../../test/TestWrapper';

const baseArticle: Article = {
  source: { id: 'bbc', name: 'BBC News' },
  author: 'Jane Doe',
  title: 'Breaking: Something Happened Today',
  description: 'A detailed description of the event.',
  url: 'https://bbc.com/article',
  urlToImage: 'https://bbc.com/image.jpg',
  publishedAt: '2024-03-10T09:30:00Z',
  content: 'The full article content goes here. [+500 chars]',
};

const renderCard = (props?: Partial<Article>, onPress?: jest.Mock) =>
  render(
    <ArticleCard article={{ ...baseArticle, ...props }} onPress={onPress} />,
    { wrapper: TestWrapper },
  );

describe('Component: ArticleCard', () => {
  describe('rendering', () => {
    it('renders the article title', () => {
      renderCard();
      expect(screen.getByText(baseArticle.title)).toBeTruthy();
    });

    it('renders the source name', () => {
      renderCard();
      expect(screen.getByText('BBC News')).toBeTruthy();
    });

    it('renders the formatted date', () => {
      renderCard();
      expect(screen.getByText('10 Mar 2024')).toBeTruthy();
    });

    it('renders the description when present', () => {
      renderCard();
      expect(screen.getByText(baseArticle.description!)).toBeTruthy();
    });

    it('does not render description when null', () => {
      renderCard({ description: null });
      expect(screen.queryByText(baseArticle.description!)).toBeNull();
    });

    it('renders cleaned content when present', () => {
      renderCard();
      expect(
        screen.getByText('The full article content goes here.'),
      ).toBeTruthy();
    });

    it('does not render content when null', () => {
      renderCard({ content: null });
      expect(
        screen.queryByText('The full article content goes here.'),
      ).toBeNull();
    });
  });

  describe('image', () => {
    it('renders image when urlToImage is provided', () => {
      renderCard();
      expect(
        screen.getByLabelText(`Image for: ${baseArticle.title}`),
      ).toBeTruthy();
    });

    it('does not render image when urlToImage is null', () => {
      renderCard({ urlToImage: null });
      expect(
        screen.queryByLabelText(`Image for: ${baseArticle.title}`),
      ).toBeNull();
    });
  });

  describe('accessibility', () => {
    it('has button role', () => {
      renderCard();
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('has correct accessibilityLabel', () => {
      renderCard();
      expect(
        screen.getByLabelText(
          `${baseArticle.title}. From BBC News, 10 Mar 2024`,
        ),
      ).toBeTruthy();
    });

    it('has correct accessibilityHint', () => {
      renderCard();
      expect(screen.getByRole('button')).toHaveProp(
        'accessibilityHint',
        'Double tap to read the full article',
      );
    });
  });

  describe('interaction', () => {
    it('calls onPress when pressed', () => {
      const mockOnPress = jest.fn();
      renderCard(undefined, mockOnPress);

      fireEvent.press(screen.getByRole('button'));
      expect(mockOnPress).toHaveBeenCalledWith(baseArticle);
    });
  });
});
