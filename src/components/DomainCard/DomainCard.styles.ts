import { StyleSheet } from 'react-native';
import { Theme } from '../../theme/Theme';

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    card: {
      flex: 1,
      margin: theme.spacing.xs,
      minHeight: 100,
      borderRadius: theme.radius.lg,
      backgroundColor: theme.colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing.md,
      borderWidth: 2,
      borderColor: 'transparent',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.07,
      shadowRadius: 4,
      elevation: 2,
    },
    cardSelected: {
      backgroundColor: theme.colors.surfaceRaised,
      borderWidth: 2,
    },
    colorDot: {
      width: 36,
      height: 36,
      borderRadius: theme.radius.lg,
      marginBottom: theme.spacing.sm,
    },
    label: {
      ...theme.typography.headingSmall,
      color: theme.colors.textPrimary,
    },
    url: {
      ...theme.typography.labelSmall,
      color: theme.colors.textSecondary,
      marginTop: 2,
    },
    checkmark: {
      position: 'absolute',
      top: theme.spacing.sm,
      right: theme.spacing.sm,
      width: 20,
      height: 20,
      borderRadius: theme.radius.full,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkmarkText: {
      color: '#FFFFFF',
      fontSize: 11,
      fontWeight: '700',
    },
    pressed: {
      opacity: 0.75,
    },
  });

export default createStyles;
