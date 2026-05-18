import { useCallback } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useArticles } from '../../hooks/useArticles';
import { ArticleCard } from '../../components/ArticleCard/ArticleCard';
import { FlashList } from '@shopify/flash-list';
import useThemeStyles from '../../hooks/useThemeStyles';
import createStyles from './Articles.styles';

type ArticlesScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Articles'
>;

const ArticlesScreen = ({ route }: ArticlesScreenProps) => {
  const styles = useThemeStyles(createStyles);
  const { selectedDomains } = route.params;
  const domainUrls = selectedDomains.map(d => d.url);
  const { articles, isLoadingMore, hasMore, fetchMore } = useArticles({
    domains: domainUrls,
    sortBy: 'publishedAt',
  });

  const handleEndReached = useCallback(() => {
    if (!isLoadingMore && hasMore) {
      fetchMore();
    }
  }, [isLoadingMore, hasMore, fetchMore]);

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <View style={styles.header}>
        <Text style={styles.title}>Articles</Text>
        <Text style={styles.subtitle}>Scroll down to load more.</Text>
      </View>
      <FlashList
        data={articles}
        keyExtractor={(item, index) => `${item.url}-${index}`}
        renderItem={({ item: article }) => (
          <ArticleCard key={article.url} article={article} />
        )}
        style={{ flex: 1 }}
        onEndReachedThreshold={0.3}
        onEndReached={handleEndReached}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default ArticlesScreen;
