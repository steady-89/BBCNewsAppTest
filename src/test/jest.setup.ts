jest.mock('react-native-config', () => ({
  Config: {
    NEWS_API_KEY: 'test-api-key',
  },
}));

export const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn().mockReturnValue({
    navigate: mockNavigate,
  }),
}));
