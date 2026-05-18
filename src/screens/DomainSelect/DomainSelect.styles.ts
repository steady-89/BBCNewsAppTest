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
    footer: {
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing.md,
      paddingTop: theme.spacing.sm,
      backgroundColor: theme.colors.background,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: theme.colors.border,
    },
    button: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.radius.xl,
      paddingVertical: theme.spacing.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonPressed: {
      backgroundColor: theme.colors.primaryPressed,
    },
    buttonText: {
      ...theme.typography.headingSmall,
      color: '#FFFFFF',
    },
    buttonDisabled: {
      backgroundColor: theme.colors.primaryDisabled,
    },
  });

export default createStyles;
