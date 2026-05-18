import React, { useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { Article } from '../../types';
import { formatDate } from '../../utils/formatDate';
import { cleanContent } from '../../utils/cleanContent';
import useThemeStyles from '../../hooks/useThemeStyles';
import createStyles from './ArticleCard.styles';

interface ArticleCardProps {
  article: Article;
  onPress?: (article: Article) => void;
}

const ArticleCard = ({ article, onPress }: ArticleCardProps) => {
  const styles = useThemeStyles(createStyles);
  const [imageError, setImageError] = useState(false);

  const showImage = !!article.urlToImage && !imageError;
  const cleanedContent = cleanContent(article.content);
  const formattedDate = formatDate(article.publishedAt);

  return (
    <Pressable
      onPress={() => onPress?.(article)}
      accessibilityRole="button"
      accessible
      accessibilityLabel={`${article.title}. From ${article.source.name}, ${formattedDate}`}
      accessibilityHint="Double tap to read the full article"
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
          <Text style={styles.date}>{formattedDate}</Text>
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
};

export default ArticleCard;
