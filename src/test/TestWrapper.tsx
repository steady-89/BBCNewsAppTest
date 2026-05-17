import { ThemeProvider } from '../providers/ThemeProvider';
import theme from '../theme/Theme';

interface TestWrapperProps {
  children: React.ReactNode;
}

const TestWrapper = ({ children }: TestWrapperProps) => (
  <ThemeProvider theme={theme}>{children}</ThemeProvider>
);

export default TestWrapper;
