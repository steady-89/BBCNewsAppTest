import { Text, View } from 'react-native';
import DomainCard from '../../components/DomainCard/DomainCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DOMAINS } from '../../constants/domains';
import useThemeStyles from '../../hooks/useThemeStyles';
import createStyles from './DomainSelect.styles';
import { useState } from 'react';
import { Domain } from '../../types';

const DomainSelectScreen = () => {
  const styles = useThemeStyles(createStyles);
  const [selectedDomains, setSelectedDomains] = useState<Domain[]>([]);

  const toggleDomain = (domain: Domain) => {
    setSelectedDomains(prev =>
      prev.some(d => d.url === domain.url)
        ? prev.filter(d => d.url !== domain.url)
        : [...prev, domain],
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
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
    </SafeAreaView>
  );
};

export default DomainSelectScreen;
