import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import DomainCard from './DomainCard';
import { ThemeProvider } from '../../providers/ThemeProvider';
import theme from '../../theme/Theme';
import { Domain } from '../../types';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider theme={theme}>{children}</ThemeProvider>
);

const mockDomain: Domain = {
  label: 'BBC',
  url: 'bbc.com',
  color: '#BB1919',
};

const mockOnPress = jest.fn();

const renderCard = (isSelected = false) =>
  render(
    <DomainCard
      domain={mockDomain}
      isSelected={isSelected}
      onPress={mockOnPress}
    />,
    { wrapper },
  );

describe('Component: DomainCard', () => {
  beforeEach(() => jest.clearAllMocks());

  describe('rendering', () => {
    it('renders the domain label', () => {
      renderCard();
      expect(screen.getByText('BBC')).toBeTruthy();
    });

    it('renders the domain url', () => {
      renderCard();
      expect(screen.getByText('bbc.com')).toBeTruthy();
    });

    it('does not render the checkmark when not selected', () => {
      renderCard(false);
      expect(screen.queryByText('✓')).toBeNull();
    });

    it('renders the checkmark when selected', () => {
      renderCard(true);
      expect(screen.getByText('✓')).toBeTruthy();
    });
  });

  describe('accessibility', () => {
    it('has checkbox role', () => {
      renderCard();
      expect(screen.getByRole('checkbox')).toBeTruthy();
    });

    it('has unchecked state when not selected', () => {
      renderCard(false);
      expect(screen.getByRole('checkbox')).toHaveProp('accessibilityState', {
        checked: false,
      });
    });

    it('has checked state when selected', () => {
      renderCard(true);
      expect(screen.getByRole('checkbox')).toHaveProp('accessibilityState', {
        checked: true,
      });
    });

    it('has correct accessibilityLabel when not selected', () => {
      renderCard(false);
      expect(screen.getByLabelText('BBC, not selected')).toBeTruthy();
    });

    it('has correct accessibilityLabel when selected', () => {
      renderCard(true);
      expect(screen.getByLabelText('BBC, selected')).toBeTruthy();
    });
  });

  describe('interaction', () => {
    it('calls onPress with the domain when the component is pressed', () => {
      renderCard();

      const card = screen.getByRole('checkbox');

      fireEvent.press(card);
      expect(mockOnPress).toHaveBeenCalledTimes(1);
      expect(mockOnPress).toHaveBeenCalledWith(mockDomain);
    });
  });
});
