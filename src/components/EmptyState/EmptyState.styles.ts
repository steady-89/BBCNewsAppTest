import { Theme } from '../../theme/Theme';
import { StyleSheet } from 'react-native';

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
    emojiContainer: {
      marginTop: 72,
    },
    emoji: {
      fontSize: 120,
      alignSelf: 'center',
    },
  });

export default createStyles;
