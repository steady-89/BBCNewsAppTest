import { ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useArticles } from '../../hooks/useArticles';
import { ArticleCard } from '../../components/ArticleCard/ArticleCard';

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
        {articles?.map(article => (
          <ArticleCard key={article.url} article={article} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ArticlesScreen;
