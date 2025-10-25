import React, { useEffect, useState } from 'react';
import { ScrollView, RefreshControl, StyleSheet, View } from 'react-native';
import { Appbar, Text, ActivityIndicator, FAB } from 'react-native-paper';
import { useApp } from '../store/store';
import { weatherService } from '../services/weatherService';
import { newsService } from '../services/newsService';
import { WeatherCard } from '../components/WeatherCard';
import { NewsCard } from '../components/NewsCard';

export const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { state, dispatch } = useApp();
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });

      // Fetch weather data
      const weatherData = await weatherService.getCurrentWeather(
        state.settings.location,
        state.settings.temperatureUnit
      );
      dispatch({ type: 'SET_WEATHER', payload: weatherData });

      // Determine weather condition and fetch appropriate news
      const weatherCondition = weatherService.getWeatherCondition(
        weatherData.temperature,
        state.settings.temperatureUnit
      );

      const newsData = await newsService.getNews(
        state.settings.newsCategories,
        weatherCondition
      );
      dispatch({ type: 'SET_NEWS', payload: newsData });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: (error as Error).message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchData();
  }, [state.settings.location, state.settings.temperatureUnit, state.settings.newsCategories]);

  if (state.loading && !refreshing) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading weather and news...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Weather & News" />
        <Appbar.Action icon="cog" onPress={() => navigation.navigate('Settings')} />
      </Appbar.Header>

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {state.error && (
          <Text style={styles.error}>Error: {state.error}</Text>
        )}

        {state.weather && (
          <WeatherCard 
            weather={state.weather} 
            unit={state.settings.temperatureUnit} 
          />
        )}

        <View style={styles.newsSection}>
          <Text variant="headlineSmall" style={styles.newsTitle}>
            News Headlines
          </Text>
          {state.news.map((article, index) => (
            <NewsCard key={index} article={article} />
          ))}
        </View>
      </ScrollView>

      <FAB
        style={styles.fab}
        icon="refresh"
        onPress={onRefresh}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loadingText: {
    marginTop: 16
  },
  error: {
    color: 'red',
    textAlign: 'center',
    margin: 16,
    padding: 12,
    backgroundColor: '#ffebee',
    borderRadius: 8
  },
  newsSection: {
    padding: 16
  },
  newsTitle: {
    marginBottom: 16,
    fontWeight: 'bold'
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200ee'
  }
});