import { Text, View } from 'react-native';
import DomainCard from '../../components/DomainCard/DomainCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DOMAINS } from '../../constants/domains';
import useThemeStyles from '../../hooks/useThemeStyles';
import createStyles from './DomainSelect.styles';

const DomainSelectScreen = () => {
  const styles = useThemeStyles(createStyles);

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
          isSelected={false}
          onPress={() => {}}
        />
      ))}
    </SafeAreaView>
  );
};

export default DomainSelectScreen;
