import React, { createContext, useContext, useReducer } from 'react';

const initialState = {
  weather: null,
  news: [],
  settings: {
    temperatureUnit: 'celsius',
    newsCategories: ['general'],
location: '' // ✅ Remove 'London' - make it empty
  },
  loading: false,
  error: null
};

const appReducer = (state, action) => {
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

const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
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