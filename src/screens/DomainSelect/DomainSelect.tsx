import { Pressable, ScrollView, Text, View } from 'react-native';
import DomainCard from '../../components/DomainCard/DomainCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DOMAINS } from '../../constants/domains';
import useThemeStyles from '../../hooks/useThemeStyles';
import createStyles from './DomainSelect.styles';
import { useState } from 'react';
import { Domain } from '../../types';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';

const DomainSelectScreen = () => {
  const styles = useThemeStyles(createStyles);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [selectedDomains, setSelectedDomains] = useState<Domain[]>([]);

  const hasSelection = selectedDomains.length > 0;

  const toggleDomain = (domain: Domain) => {
    setSelectedDomains(prev =>
      prev.some(d => d.url === domain.url)
        ? prev.filter(d => d.url !== domain.url)
        : [...prev, domain],
    );
  };

  const handleViewArticles = () => {
    navigation.navigate('Articles', { selectedDomains });
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>News Reader</Text>
          <Text style={styles.subtitle}>
            Select one or more sources to get started
          </Text>
        </View>
        {DOMAINS.map(domain => (
          <DomainCard
            key={domain.url}
            domain={domain}
            isSelected={selectedDomains.some(d => d.url === domain.url)}
            onPress={() => toggleDomain(domain)}
          />
        ))}
      </ScrollView>
      <View style={styles.footer}>
        <Pressable
          onPress={handleViewArticles}
          disabled={!hasSelection}
          accessibilityRole="button"
          accessibilityState={{ disabled: !hasSelection }}
          accessibilityLabel={
            hasSelection
              ? `View articles from ${selectedDomains
                  .map(d => d.label)
                  .join(', ')}`
              : 'Select at least one source to continue'
          }
          style={({ pressed }) => [
            styles.button,
            !hasSelection && styles.buttonDisabled,
            pressed && hasSelection && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>
            {hasSelection
              ? `View Articles (${selectedDomains.length})`
              : 'View Articles'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default DomainSelectScreen;
