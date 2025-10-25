import React from 'react';
import { Linking, StyleSheet } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import { NewsArticle } from '../store/types';

interface NewsCardProps {
  article: NewsArticle;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
  const handleReadMore = () => {
    Linking.openURL(article.url);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleMedium" style={styles.title}>
          {article.title}
        </Text>
        <Text variant="bodyMedium" style={styles.description}>
          {article.description}
        </Text>
        <Text variant="bodySmall" style={styles.source}>
          {article.source} • {formatDate(article.publishedAt)}
        </Text>
      </Card.Content>
      <Card.Actions>
        <Button mode="contained" onPress={handleReadMore}>
          Read More
        </Button>
      </Card.Actions>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 8,
    elevation: 2
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 8
  },
  description: {
    color: '#666',
    marginBottom: 8
  },
  source: {
    color: '#999',
    fontStyle: 'italic'
  }
});