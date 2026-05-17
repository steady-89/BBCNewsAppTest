import { SafeAreaView } from 'react-native-safe-area-context';
import { DOMAINS } from '../../constants/domains';
import DomainCard from '../../components/DomainCard/DomainCard';

const DomainSelectScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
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
