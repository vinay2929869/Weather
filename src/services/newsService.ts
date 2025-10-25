import axios from 'axios';
import { NewsArticle, WeatherCondition } from '../store/types';

const NEWS_API_KEY = '3fc6b89421d84e1fbb6301452f34ed2c'
const BASE_URL = 'https://newsapi.org/v2';

export const newsService = {
  async getNews(categories: string[], weatherCondition: WeatherCondition): Promise<NewsArticle[]> {
    try {
      // Map weather conditions to news keywords
      const weatherKeywords: Record<WeatherCondition, string[]> = {
        cold: ['depressing', 'sad', 'gloomy', 'tragic', 'death', 'loss'],
        hot: ['fear', 'anxiety', 'terror', 'panic', 'danger', 'threat'],
        cool: ['winning', 'happy', 'success', 'achievement', 'celebration', 'joy']
      };

      const keywords = weatherKeywords[weatherCondition];
      const query = keywords.join(' OR ');

      const response = await axios.get(`${BASE_URL}/everything`, {
        params: {
          q: query,
          language: 'en',
          sortBy: 'publishedAt',
          pageSize: 20,
          apiKey: NEWS_API_KEY
        }
      });

      return response.data.articles.map((article: any) => ({
        title: article.title,
        description: article.description,
        url: article.url,
        publishedAt: article.publishedAt,
        source: article.source.name
      }));
    } catch (error) {
      // Fallback to top headlines if everything endpoint fails
      return this.getTopHeadlines(categories);
    }
  },

  async getTopHeadlines(categories: string[]): Promise<NewsArticle[]> {
    try {
      const response = await axios.get(`${BASE_URL}/top-headlines`, {
        params: {
          category: categories[0] || 'general',
          country: 'us',
          pageSize: 20,
          apiKey: NEWS_API_KEY
        }
      });

      return response.data.articles.map((article: any) => ({
        title: article.title,
        description: article.description,
        url: article.url,
        publishedAt: article.publishedAt,
        source: article.source.name
      }));
    } catch (error) {
      throw new Error('Failed to fetch news');
    }
  }
};