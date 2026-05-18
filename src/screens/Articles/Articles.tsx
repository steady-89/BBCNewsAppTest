import { useCallback } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useArticles } from '../../hooks/useArticles';
import ArticleCard from '../../components/ArticleCard/ArticleCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import { FlashList } from '@shopify/flash-list';
import useThemeStyles from '../../hooks/useThemeStyles';
import createStyles from './Articles.styles';
import { ActivityIndicator } from 'react-native';
import { NewsApiError } from '../../api/newsApi';

type ArticlesScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Articles'
>;

const ArticlesScreen = ({ route }: ArticlesScreenProps) => {
  const styles = useThemeStyles(createStyles);
  const { selectedDomains } = route.params;
  const domainUrls = selectedDomains.map(d => d.url);
  const {
    articles,
    isLoading,
    error,
    isError,
    refetch,
    isLoadingMore,
    hasMore,
    fetchMore,
  } = useArticles({
    domains: domainUrls,
    sortBy: 'publishedAt',
  });

  const handleEndReached = useCallback(() => {
    if (!isLoadingMore && hasMore) {
      fetchMore();
    }
  }, [isLoadingMore, hasMore, fetchMore]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.screenContainer}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <EmptyState
        title="Failed to load articles."
        subtitle={
          error instanceof NewsApiError
            ? error.message
            : 'Please check your network connection and try again.'
        }
        emoji="⚠️"
        onPress={() => refetch()}
        buttonText="Try Again"
      />
    );
  }

  if (articles.length === 0) {
    return (
      <EmptyState
        title="No articles found"
        subtitle="We appear to have run out."
        emoji="📭"
        onPress={() => refetch()}
        buttonText="Try again later"
      />
    );
  }

  return (
    <SafeAreaView style={styles.screenContainer}>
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
