import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, WeatherData, NewsArticle, AppSettings } from './types';

const initialState: AppState = {
  weather: null,
  news: [],
  settings: {
    temperatureUnit: 'celsius',
    newsCategories: ['general'],
    location: 'London'
  },
  loading: false,
  error: null
};

type Action =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_WEATHER'; payload: WeatherData }
  | { type: 'SET_NEWS'; payload: NewsArticle[] }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppSettings> };

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_WEATHER':
      return { ...state, weather: action.payload };
    case 'SET_NEWS':
      return { ...state, news: action.payload };
    case 'UPDATE_SETTINGS':
      return { 
        ...state, 
        settings: { ...state.settings, ...action.payload } 
      };
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};