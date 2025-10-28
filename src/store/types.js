// Weather related types
export const WeatherData = {
  temperature: 0,
  condition: '',
  description: '',
  city: '',
  forecast: []
};

export const ForecastDay = {
  date: '',
  temperature: 0,
  condition: ''
};

// News related types
export const NewsArticle = {
  title: '',
  description: '',
  url: '',
  publishedAt: '',
  source: ''
};

// App settings types
export const AppSettings = {
  temperatureUnit: 'celsius',
  newsCategories: ['general'],
  location: ''
};

// Main app state
export const AppState = {
  weather: null,
  news: [],
  settings: AppSettings,
  loading: false,
  error: null
};

// Weather condition types
export const WeatherCondition = {
  HOT: 'hot',
  COLD: 'cold',
  COOL: 'cool'
};