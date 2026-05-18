import { useTheme } from '../providers/ThemeProvider';
import { Theme } from '../theme/Theme';
import { useMemo } from 'react';
import { StyleSheet } from 'react-native';

const useThemeStyles = <T extends StyleSheet.NamedStyles<T>>(
  createStyles: (theme: Theme) => T,
) => {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [createStyles, theme]);

  return styles;
};

export default useThemeStyles;
