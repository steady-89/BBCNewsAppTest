import { StyleSheet } from 'react-native';
import { Theme } from '../../theme/Theme';

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    header: {
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.md,
      gap: theme.spacing.xs,
    },
    title: {
      ...theme.typography.displaySmall,
      color: theme.colors.textPrimary,
    },
    subtitle: {
      ...theme.typography.bodyMedium,
      color: theme.colors.textSecondary,
    },
    screenContainer: {
      flex: 1,
      padding: theme.spacing.md,
    },
  });

export default createStyles;
