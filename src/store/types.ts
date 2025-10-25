export interface WeatherData {
  temperature: number;
  condition: string;
  description: string;
  city: string;
  forecast: ForecastDay[];
}

export interface ForecastDay {
  date: string;
  temperature: number;
  condition: string;
}

export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  source: string;
}

export interface AppSettings {
  temperatureUnit: 'celsius' | 'fahrenheit';
  newsCategories: string[];
  location: string;
}

export interface AppState {
  weather: WeatherData | null;
  news: NewsArticle[];
  settings: AppSettings;
  loading: boolean;
  error: string | null;
}

export type WeatherCondition = 'hot' | 'cold' | 'cool';