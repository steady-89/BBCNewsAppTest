import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import EmptyState from './EmptyState';
import TestWrapper from '../../test/TestWrapper';

const mockOnPress = jest.fn();

const defaultProps = {
  title: 'No articles found',
  emoji: '📭',
  onPress: mockOnPress,
  buttonText: 'Try Again',
};

const renderComponent = (
  props?: Partial<typeof defaultProps & { subtitle: string }>,
) =>
  render(<EmptyState {...defaultProps} {...props} />, { wrapper: TestWrapper });

describe('Component: EmptyState', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('rendering', () => {
    it('renders the title', () => {
      renderComponent();
      expect(screen.getByText('No articles found')).toBeTruthy();
    });

    it('renders the button text', () => {
      renderComponent();
      expect(screen.getByText('Try Again')).toBeTruthy();
    });

    it('renders the subtitle when provided', () => {
      renderComponent({ subtitle: 'Please try again later' });
      expect(screen.getByText('Please try again later')).toBeTruthy();
    });
  });

  describe('accessibility', () => {
    it('has button role on the pressable', () => {
      renderComponent();
      expect(screen.getByRole('button')).toBeTruthy();
    });

    it('has thecorrect accessibilityLabel on the button', () => {
      renderComponent();
      expect(screen.getByLabelText('Try Again')).toBeTruthy();
    });
  });

  describe('interaction', () => {
    it('calls onPress when button is pressed', () => {
      renderComponent();
      fireEvent.press(screen.getByRole('button'));
      expect(mockOnPress).toHaveBeenCalledTimes(1);
    });
  });
});
