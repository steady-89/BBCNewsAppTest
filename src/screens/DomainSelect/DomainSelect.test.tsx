import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import DomainSelectScreen from './DomainSelect';
import { ThemeProvider } from '../../providers/ThemeProvider';
import { DOMAINS } from '../../constants/domains';
import theme from '../../theme/Theme';
import { mockNavigate } from '../../test/jest.setup';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider theme={theme}>{children}</ThemeProvider>
);

const renderScreen = () => render(<DomainSelectScreen />, { wrapper });

describe('DomainSelectScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('rendering', () => {
    it('renders the screen title', () => {
      renderScreen();
      expect(screen.getByText('News Reader')).toBeTruthy();
    });

    it('renders the subtitle', () => {
      renderScreen();
      expect(
        screen.getByText('Select one or more sources to get started'),
      ).toBeTruthy();
    });

    it.each(DOMAINS)('renders a card for the %s domain', domain => {
      renderScreen();
      expect(screen.getByText(domain.label)).toBeTruthy();
    });

    it('renders the View Articles button', () => {
      renderScreen();
      expect(screen.getByText('View Articles')).toBeTruthy();
    });
  });

  describe('button state', () => {
    it('is disabled when no domains are selected', () => {
      renderScreen();

      expect(
        screen.getByRole('button', {
          name: 'Select at least one source to continue',
        }),
      ).toBeDisabled();
    });

    it('is enabled when at least one domain is selected', () => {
      renderScreen();

      fireEvent.press(screen.getByText(DOMAINS[0].label));
      expect(
        screen.getByRole('button', { name: /View articles from/i }),
      ).not.toBeDisabled();
    });

    it('shows the selection count in the button label', () => {
      renderScreen();

      fireEvent.press(screen.getByText(DOMAINS[0].label));
      fireEvent.press(screen.getByText(DOMAINS[1].label));

      expect(screen.getByText('View Articles (2)')).toBeTruthy();
    });

    it('updates the accessibility label with the currently selected domain names', () => {
      renderScreen();

      fireEvent.press(screen.getByText(DOMAINS[0].label));
      expect(
        screen.getByRole('button', {
          name: `View articles from ${DOMAINS[0].label}`,
        }),
      ).toBeTruthy();
    });
  });

  describe('domain selection', () => {
    it('selects a domain when its card is pressed', () => {
      renderScreen();

      fireEvent.press(screen.getByText(DOMAINS[0].label));
      expect(screen.getByText('View Articles (1)')).toBeTruthy();
    });

    it('deselects a domain when its card is pressed again', () => {
      renderScreen();

      fireEvent.press(screen.getByText(DOMAINS[0].label));
      fireEvent.press(screen.getByText(DOMAINS[0].label));
      expect(screen.getByText('View Articles')).toBeTruthy();
    });

    it('supports selecting multiple domains', () => {
      renderScreen();

      fireEvent.press(screen.getByText(DOMAINS[0].label));
      fireEvent.press(screen.getByText(DOMAINS[1].label));
      fireEvent.press(screen.getByText(DOMAINS[2].label));
      expect(screen.getByText('View Articles (3)')).toBeTruthy();
    });
  });

  describe('navigation', () => {
    it('navigates to the Articles screen with the selected domains when the button is pressed', () => {
      renderScreen();

      fireEvent.press(screen.getByText(DOMAINS[0].label));
      fireEvent.press(
        screen.getByRole('button', { name: /View articles from/i }),
      );

      expect(mockNavigate).toHaveBeenCalledWith('Articles', {
        selectedDomains: [DOMAINS[0]],
      });
    });

    it('does not navigate when no domains are selected', () => {
      renderScreen();

      fireEvent.press(
        screen.getByRole('button', {
          name: 'Select at least one source to continue',
        }),
      );
      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('passes all selected domains to the Articles screen', () => {
      renderScreen();

      fireEvent.press(screen.getByText(DOMAINS[0].label));
      fireEvent.press(screen.getByText(DOMAINS[1].label));

      fireEvent.press(
        screen.getByRole('button', { name: /View articles from/i }),
      );

      expect(mockNavigate).toHaveBeenCalledWith('Articles', {
        selectedDomains: [DOMAINS[0], DOMAINS[1]],
      });
    });
  });
});
