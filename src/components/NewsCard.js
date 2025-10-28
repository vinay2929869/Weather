import React from 'react';
import { Linking, View } from 'react-native';
import { Card, Text, Button } from 'react-native-paper';
import tw from 'twrnc';

export const NewsCard = ({ article, onPress }) => {
  const handleReadMore = () => {
    if (article.url) {
      Linking.openURL(article.url);
    }
  };

  const handleCardPress = () => {
    if (onPress) {
      onPress(article);
    } else {
      handleReadMore();
    }
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffTime = Math.abs(now - date);
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 0) {
        return 'Today';
      } else if (diffDays === 1) {
        return 'Yesterday';
      } else if (diffDays < 7) {
        return `${diffDays} days ago`;
      } else {
        return date.toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric' 
        });
      }
    } catch {
      return 'Recent';
    }
  };

  // Get category color
  const getCategoryColor = (category) => {
    const colors = {
      general: '#3B82F6',
      business: '#10B981',
      entertainment: '#8B5CF6',
      health: '#EF4444',
      science: '#F59E0B',
      sports: '#84CC16',
      technology: '#06B6D4'
    };
    return colors[category?.toLowerCase()] || '#6B7280';
  };

  return (
    <Card 
      style={tw`mx-4 my-2 rounded-2xl shadow-lg border border-slate-200 overflow-hidden`}
      onPress={handleCardPress}
    >
      <Card.Content style={tw`p-5`}>
        {/* Header with source and date */}
        <View style={tw`flex-row items-center justify-between mb-3`}>
          <View style={tw`flex-row items-center`}>
            {article.category && (
              <View 
                style={[
                  tw`px-2 py-1 rounded-full mr-2`,
                  { backgroundColor: `${getCategoryColor(article.category)}20` }
                ]}
              >
                <Text 
                  style={[
                    tw`text-xs font-semibold`,
                    { color: getCategoryColor(article.category) }
                  ]}
                >
                  {article.category?.charAt(0).toUpperCase() + article.category?.slice(1)}
                </Text>
              </View>
            )}
            <Text style={tw`text-slate-500 text-xs font-medium`}>
              {article.source}
            </Text>
          </View>
          <Text style={tw`text-slate-400 text-xs`}>
            {formatDate(article.publishedAt)}
          </Text>
        </View>

        {/* Title */}
        <Text 
          style={tw`text-slate-900 text-lg font-bold leading-6 mb-3`}
          numberOfLines={3}
        >
          {article.title}
        </Text>

        {/* Description */}
        {article.description && (
          <Text 
            style={tw`text-slate-600 text-sm leading-5 mb-4`}
            numberOfLines={3}
          >
            {article.description}
          </Text>
        )}

        {/* Read More Button */}
        <View style={tw`flex-row justify-between items-center`}>
          <Button 
            mode="contained"
            onPress={handleReadMore}
            style={tw`bg-blue-500 rounded-xl shadow-sm`}
            labelStyle={tw`text-white font-semibold text-sm`}
            compact
          >
            Read Full Story
          </Button>
          
          {/* Country flag if available */}
          {article.country && (
            <View style={tw`bg-slate-100 px-2 py-1 rounded-full`}>
              <Text style={tw`text-slate-600 text-xs font-medium`}>
                {article.country.toUpperCase()}
              </Text>
            </View>
          )}
        </View>
      </Card.Content>
    </Card>
  );
};

// Alternative compact design
export const NewsCardCompact = ({ article }) => {
  const handleReadMore = () => {
    if (article.url) {
      Linking.openURL(article.url);
    }
  };

  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    } catch {
      return 'Recent';
    }
  };

  return (
    <Card 
      style={tw`mx-4 my-1 rounded-xl border border-slate-200 overflow-hidden`}
      onPress={handleReadMore}
    >
      <Card.Content style={tw`p-4`}>
        <View style={tw`flex-row justify-between items-start mb-2`}>
          <Text style={tw`text-slate-500 text-xs font-medium flex-1`}>
            {article.source}
          </Text>
          <Text style={tw`text-slate-400 text-xs`}>
            {formatDate(article.publishedAt)}
          </Text>
        </View>
        
        <Text 
          style={tw`text-slate-900 font-semibold text-base leading-5`}
          numberOfLines={2}
        >
          {article.title}
        </Text>
      </Card.Content>
    </Card>
  );
};

// Featured news card with image placeholder
export const NewsCardFeatured = ({ article }) => {
  const handleReadMore = () => {
    if (article.url) {
      Linking.openURL(article.url);
    }
  };

  return (
    <Card 
      style={tw`mx-4 my-3 rounded-2xl shadow-xl border border-slate-300 overflow-hidden`}
      onPress={handleReadMore}
    >
      {/* Image placeholder */}
      <View style={tw`bg-gradient-to-r from-blue-500 to-purple-600 h-40 justify-end p-4`}>
        <View style={tw`bg-black/30 rounded-xl p-2 self-start`}>
          <Text style={tw`text-white text-xs font-semibold`}>
            Featured Story
          </Text>
        </View>
      </View>

      <Card.Content style={tw`p-5`}>
        <View style={tw`flex-row justify-between items-center mb-3`}>
          <Text style={tw`text-slate-500 text-sm font-medium`}>
            {article.source}
          </Text>
          <Text style={tw`text-slate-400 text-xs`}>
            {new Date(article.publishedAt).toLocaleDateString()}
          </Text>
        </View>

        <Text 
          style={tw`text-slate-900 text-xl font-bold leading-6 mb-3`}
          numberOfLines={3}
        >
          {article.title}
        </Text>

        {article.description && (
          <Text 
            style={tw`text-slate-600 text-base leading-6 mb-4`}
            numberOfLines={3}
          >
            {article.description}
          </Text>
        )}

        <Button 
          mode="contained"
          onPress={handleReadMore}
          style={tw`bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl`}
          labelStyle={tw`text-white font-semibold`}
        >
          Read Full Article
        </Button>
      </Card.Content>
    </Card>
  );
};

export default NewsCard;