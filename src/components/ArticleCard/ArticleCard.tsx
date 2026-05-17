import React, { useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import useThemeStyles from '../../hooks/useThemeStyles';
import { Article } from '../../types';
import createStyles from './ArticleCard.styles';

interface ArticleCardProps {
  article: Article;
  onPress?: (article: Article) => void;
}

function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function cleanContent(content: string | null): string | null {
  if (!content) return null;
  return content.replace(/\s*\[?\+?\d+\s*chars?\]?$/i, '').trim() || null;
}

export function ArticleCard({ article, onPress }: ArticleCardProps) {
  const styles = useThemeStyles(createStyles);
  const [imageError, setImageError] = useState(false);

  const showImage = !!article.urlToImage && !imageError;
  const cleanedContent = cleanContent(article.content);

  return (
    <Pressable
      onPress={() => onPress?.(article)}
      accessibilityRole="button"
      accessible
      accessibilityLabel={`${article.title}. From ${
        article.source.name
      }, ${formatDate(article.publishedAt)}`}
      accessibilityHint="Double tap to read full article"
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      {showImage && (
        <Image
          source={{ uri: article.urlToImage! }}
          style={styles.image}
          onError={() => setImageError(true)}
          accessibilityLabel={`Image for: ${article.title}`}
          resizeMode="cover"
        />
      )}
      <View style={styles.body}>
        <View style={styles.meta}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>{article.source.name}</Text>
          </View>
          <Text style={styles.date}>{formatDate(article.publishedAt)}</Text>
        </View>
        <Text style={styles.title} numberOfLines={3}>
          {article.title}
        </Text>
        {article.description ? (
          <Text style={styles.description} numberOfLines={3}>
            {article.description}
          </Text>
        ) : null}
        {cleanedContent ? (
          <Text style={styles.content} numberOfLines={2}>
            {cleanedContent}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}
