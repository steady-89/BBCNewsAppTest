import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '../providers/ThemeProvider';
import theme from '../theme/Theme';

interface TestWrapperProps {
  children: React.ReactNode;
}

const testQueryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: 0,
      gcTime: 0,
    },
  },
});

const TestWrapper = ({ children }: TestWrapperProps) => (
  <ThemeProvider theme={theme}>
    <QueryClientProvider client={testQueryClient}>
      {children}
    </QueryClientProvider>
  </ThemeProvider>
);

export default TestWrapper;
