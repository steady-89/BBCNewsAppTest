import { Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import useThemeStyles from '../../hooks/useThemeStyles';
import createStyles from './EmptyState.styles';

interface EmptyStateProps {
  title: string;
  subtitle?: string;
  emoji: string;
  onPress: () => void;
  buttonText: string;
}

const EmptyState = ({
  title,
  subtitle,
  emoji,
  onPress,
  buttonText,
}: EmptyStateProps) => {
  const styles = useThemeStyles(createStyles);

  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      <View style={styles.emojiContainer} testID="emoji-container">
        <Text style={styles.emoji} accessibilityElementsHidden>
          {emoji}
        </Text>
      </View>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={buttonText}
      >
        <Text style={styles.buttonText}>{buttonText}</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default EmptyState;
