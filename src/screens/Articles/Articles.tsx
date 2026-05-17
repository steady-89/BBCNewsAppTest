import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchArticles } from '../../api/newsApi';
import { useEffect, useState } from 'react';
import { Article } from '../../types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';

type ArticlesScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Articles'
>;

const ArticlesScreen = ({ route }: ArticlesScreenProps) => {
  const { selectedDomains } = route.params;
  const [dataArticles, setArticles] = useState<Article[]>([]);

  const domainUrls = selectedDomains.map(d => d.url);

  useEffect(() => {
    (async () => {
      const data = await fetchArticles({
        domains: domainUrls,
        sortBy: 'publishedAt',
        page: 1,
      });
      setArticles(data.articles);
    })();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <Text>Articles Screen</Text>
      {dataArticles?.map(article => (
        <Text key={article.url}>{article.title}</Text>
      ))}
    </SafeAreaView>
  );
};

export default ArticlesScreen;
