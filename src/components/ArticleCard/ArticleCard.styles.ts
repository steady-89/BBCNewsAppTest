import { Theme } from '../../theme/Theme';
import { StyleSheet } from 'react-native';

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      marginHorizontal: theme.spacing.md,
      marginBottom: theme.spacing.sm,
      borderRadius: theme.radius.lg,
      backgroundColor: theme.colors.surface,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.07,
      shadowRadius: 4,
      elevation: 2,
    },
    cardPressed: {
      opacity: 0.8,
    },
    image: {
      width: '100%',
      height: 180,
      backgroundColor: theme.colors.skeletonBase,
    },
    body: {
      padding: theme.spacing.md,
    },
    meta: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: theme.spacing.sm,
      gap: theme.spacing.sm,
    },
    chip: {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: 3,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.background,
    },
    chipText: {
      ...theme.typography.labelSmall,
      color: theme.colors.primary,
    },
    date: {
      ...theme.typography.labelSmall,
      color: theme.colors.textSecondary,
    },
    title: {
      ...theme.typography.headingMedium,
      color: theme.colors.textPrimary,
      marginBottom: theme.spacing.xs,
    },
    description: {
      ...theme.typography.bodyMedium,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.xs,
    },
    content: {
      ...theme.typography.bodySmall,
      color: theme.colors.textDisabled,
    },
  });

export default createStyles;
