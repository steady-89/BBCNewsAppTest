import { ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useArticles } from '../../hooks/useArticles';
import { ArticleCard } from '../../components/ArticleCard/ArticleCard';
import { FlashList } from '@shopify/flash-list';

type ArticlesScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Articles'
>;

const ArticlesScreen = ({ route }: ArticlesScreenProps) => {
  const { selectedDomains } = route.params;

  const domainUrls = selectedDomains.map(d => d.url);

  const { articles } = useArticles({
    domains: domainUrls,
    sortBy: 'publishedAt',
  });

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <ScrollView>
        <Text>Articles Screen</Text>

        <FlashList
          data={articles}
          keyExtractor={(item, index) => `${item.url}-${index}`}
          renderItem={({ item: article }) => (
            <ArticleCard key={article.url} article={article} />
          )}
          style={{ flex: 1 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ArticlesScreen;
