import { useCallback, useState } from 'react';
import { Pressable, Text, View, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/RootNavigator';
import { useArticles } from '../../hooks/useArticles';
import ArticleCard from '../../components/ArticleCard/ArticleCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import { FlashList } from '@shopify/flash-list';
import useThemeStyles from '../../hooks/useThemeStyles';
import createStyles from './Articles.styles';
import { NewsApiError } from '../../api/newsApi';
import { Article, SortBy } from '../../types';
import { useNavigation } from '@react-navigation/native';

type ArticlesScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Articles'
>;

const SORT_OPTIONS: { value: SortBy; label: string }[] = [
  { value: 'publishedAt', label: 'Latest' },
  { value: 'popularity', label: 'Popular' },
];

const ArticlesScreen = ({ route }: ArticlesScreenProps) => {
  const styles = useThemeStyles(createStyles);
  const [sortBy, setSortBy] = useState<SortBy>('publishedAt');
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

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
    sortBy,
  });

  const handleEndReached = useCallback(() => {
    if (!isLoadingMore && hasMore) {
      fetchMore();
    }
  }, [isLoadingMore, hasMore, fetchMore]);

  const renderItem = useCallback(
    ({ item }: { item: Article }) => (
      <ArticleCard
        article={item}
        onPress={() => {
          navigation.navigate('Article', { url: item.url, title: item.title });
        }}
      />
    ),
    [navigation],
  );

  const renderFooter = () => {
    if (isLoadingMore) return <ActivityIndicator />;
    if (!hasMore && articles.length > 0) {
      return (
        <Text>
          You've reached the end of available articles. Come back later for
          more.
        </Text>
      );
    }
    return null;
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.screenContainer}>
        <ActivityIndicator size="large" testID="activity-indicator" />
      </SafeAreaView>
    );
  }
  if (isError && articles.length === 0) {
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
      <View style={styles.sortRow}>
        <Text style={styles.sortLabel}>Sort:</Text>
        {SORT_OPTIONS.map(option => (
          <Pressable
            key={option.value}
            onPress={() => setSortBy(option.value)}
            accessibilityRole="radio"
            accessibilityState={{ checked: sortBy === option.value }}
            accessibilityLabel={`Sort by ${option.label}`}
            style={[
              styles.sortChip,
              sortBy === option.value && styles.sortChipActive,
            ]}
          >
            <Text
              style={[
                styles.sortChipText,
                sortBy === option.value && styles.sortChipTextActive,
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        ))}
      </View>
      <FlashList
        data={articles}
        keyExtractor={(item, index) => `${item.url}-${index}`}
        renderItem={renderItem}
        style={styles.flashlist}
        onEndReachedThreshold={0.3}
        onEndReached={handleEndReached}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={renderFooter}
      />
    </SafeAreaView>
  );
};

export default ArticlesScreen;
