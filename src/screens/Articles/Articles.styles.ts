import { StyleSheet } from 'react-native';
import { Theme } from '../../theme/Theme';

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    screenContainer: {
      flex: 1,
      padding: theme.spacing.md,
    },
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
    sortRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      gap: theme.spacing.sm,
    },
    sortLabel: {
      ...theme.typography.bodySmall,
      color: theme.colors.textSecondary,
    },
    sortChip: {
      paddingHorizontal: theme.spacing.sm + 2,
      paddingVertical: theme.spacing.xs,
      borderRadius: theme.radius.full,
      borderWidth: 1.5,
      borderColor: theme.colors.border,
    },
    sortChipActive: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    sortChipText: {
      ...theme.typography.labelLarge,
      color: theme.colors.textSecondary,
    },
    sortChipTextActive: {
      color: '#FFFFFF',
    },
    flashlist: {
      flex: 1,
    },
  });

export default createStyles;
