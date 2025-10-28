import React, { useEffect, useState } from 'react';
import { 
  ScrollView, 
  RefreshControl, 
  View, 
  Text, 
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { useApp } from '../store/store';
import { weatherService } from '../services/weatherService';
import { newsService } from '../services/newsService';
import { locationService } from '../services/locationService';
import { WeatherCard } from '../components/WeatherCard';
import { NewsCard } from '../components/NewsCard';
import { 
  RefreshIcon, 
  MyLocationIcon, 
  SettingsIcon, 
  ErrorIcon, 
  LocationOffIcon, 
  ArticleIcon 
} from '../components/CustomIcons';
import tw from 'twrnc';

export const HomeScreen = ({ navigation }) => {
  const { state, dispatch } = useApp();
  const [refreshing, setRefreshing] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);

  // Simple location handler - always use Bangalore as fallback
  const getCurrentLocation = async () => {
    try {
      setLocationLoading(true);
      console.log('📍 Getting current location...');

      let finalLocation = 'Bangalore'; // Default to Bangalore
      
      try {
        const rawLocation = await locationService.getCurrentCity();
        console.log('📍 Raw location:', rawLocation);

        if (rawLocation) {
          // Simple cleaning - just take the main city name
          let cleanedLocation = rawLocation;
          
          // Remove direction suffixes
          cleanedLocation = cleanedLocation
            .replace(/\s+(South|North|East|West|Central)$/i, '')
            .trim();
          
          // Map Bengaluru to Bangalore
          if (cleanedLocation.toLowerCase().includes('bengaluru')) {
            cleanedLocation = 'Bangalore';
          }
          
          // Use cleaned location if it's a valid city name
          if (cleanedLocation && cleanedLocation.length > 2) {
            finalLocation = cleanedLocation;
          }
        }
      } catch (locationError) {
        console.log('📍 Location service failed, using Bangalore');
        finalLocation = 'Bangalore';
      }

      console.log('📍 Final location to use:', finalLocation);
      
      dispatch({
        type: 'UPDATE_SETTINGS',
        payload: { location: finalLocation }
      });
      
      await fetchDataForLocation(finalLocation);

    } catch (error) {
      console.error('❌ Error in getCurrentLocation:', error);
      // Always fallback to Bangalore
      dispatch({ type: 'UPDATE_SETTINGS', payload: { location: 'Bangalore' } });
      await fetchDataForLocation('Bangalore');
    } finally {
      setLocationLoading(false);
    }
  };

  // Separate function to fetch data for a specific location
  const fetchDataForLocation = async (location) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });

      console.log('🌤️ Fetching weather for:', location);
      
      let weatherData;
      try {
        weatherData = await weatherService.getCurrentWeather(
          location,
          state.settings.temperatureUnit
        );
      } catch (weatherError) {
        console.log('🌤️ Weather fetch failed, trying Bangalore...');
        // If weather fails for current location, try Bangalore
        weatherData = await weatherService.getCurrentWeather(
          'Bangalore',
          state.settings.temperatureUnit
        );
        
        // Update location to Bangalore since that's what we're showing
        dispatch({
          type: 'UPDATE_SETTINGS',
          payload: { location: 'Bangalore' }
        });
      }

      if (!weatherData) {
        throw new Error('No weather data received');
      }

      dispatch({ type: 'SET_WEATHER', payload: weatherData });

      const weatherCondition = weatherService.getWeatherCondition(
        weatherData.temperature,
        state.settings.temperatureUnit
      );

      console.log('📰 Fetching news for:', location);
      const newsData = await newsService.getNews(
        state.settings.newsCategories,
        weatherCondition,
        location
      );
      
      dispatch({ type: 'SET_NEWS', payload: newsData || [] });
      
    } catch (error) {
      console.error('❌ Error in fetchDataForLocation:', error);
      
      // Always show Bangalore data even if there's an error
      try {
        console.log('🔄 Falling back to Bangalore data...');
        const bangaloreWeather = await weatherService.getCurrentWeather(
          'Bangalore',
          state.settings.temperatureUnit
        );
        
        const bangaloreNews = await newsService.getNews(
          state.settings.newsCategories,
          'moderate', // Default weather condition
          'Bangalore'
        );
        
        dispatch({ type: 'SET_WEATHER', payload: bangaloreWeather });
        dispatch({ type: 'SET_NEWS', payload: bangaloreNews || [] });
        dispatch({ type: 'UPDATE_SETTINGS', payload: { location: 'Bangalore' } });
        dispatch({ type: 'SET_ERROR', payload: null }); // Clear error since we have data
        
      } catch (fallbackError) {
        console.error('❌ Even Bangalore fallback failed:', fallbackError);
        dispatch({ type: 'SET_ERROR', payload: 'Using Bangalore data' });
      }
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const fetchData = async () => {
    await fetchDataForLocation(state.settings.location);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  const handleGetCurrentLocation = async () => {
    try {
      setLocationLoading(true);
      await getCurrentLocation();
    } catch (error) {
      console.error('❌ Error in manual location:', error);
      // Don't set error - just use Bangalore
      dispatch({ type: 'UPDATE_SETTINGS', payload: { location: 'Bangalore' } });
      await fetchDataForLocation('Bangalore');
    } finally {
      setLocationLoading(false);
    }
  };

  const tryAlternativeLocation = async (alternativeLocation = 'Bangalore') => {
    dispatch({ type: 'SET_ERROR', payload: null });
    dispatch({ type: 'SET_LOADING', payload: true });
    
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { location: alternativeLocation }
    });
    
    await fetchDataForLocation(alternativeLocation);
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  useEffect(() => {
    if (state.settings.location && state.settings.location !== 'London' && !state.loading) {
      fetchData();
    }
  }, [state.settings.location, state.settings.temperatureUnit, state.settings.newsCategories]);

  // Render loading state
  if (state.loading && !state.weather) {
    return (
      <SafeAreaView style={tw`flex-1 bg-slate-50`}>
        <StatusBar barStyle="dark-content" />
        <View style={tw`flex-1 justify-center items-center`}>
          <View style={tw`bg-white rounded-3xl p-8 mx-6 shadow-sm border border-slate-100`}>
            <ActivityIndicator size="large" color="#3B82F6" />
            <Text style={tw`text-slate-700 text-lg font-semibold text-center mt-4`}>
              {locationLoading ? '📍 Getting your location...' : '🌤️ Loading weather and news...'}
            </Text>
            <Text style={tw`text-slate-500 text-sm text-center mt-2`}>
              Location: {state.settings.location}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={tw`flex-1 bg-slate-50`}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      
      {/* Modern Header */}
      <View style={tw`bg-white px-6 py-5 border-b border-slate-100 shadow-sm`}>
        <View style={tw`flex-row items-center justify-between`}>
          <View style={tw`flex-1`}>
            <Text style={tw`text-2xl font-bold text-slate-900`}>Weather and News</Text>
            <View style={tw`flex-row items-center mt-1`}>
              <Text style={tw`text-slate-600 text-sm`}>
                {state.settings.location}
              </Text>
              {state.weather && (
                <Text style={tw`text-slate-400 text-sm mx-2`}>•</Text>
              )}
              {state.weather && (
                <Text style={tw`text-slate-600 text-sm font-semibold`}>
                  {state.weather.temperature}°{state.settings.temperatureUnit}
                </Text>
              )}
            </View>
          </View>
          
          <View style={tw`flex-row items-center`}>
            <TouchableOpacity 
              style={tw`w-10 h-10 rounded-full bg-slate-100 items-center justify-center mr-2`}
              onPress={handleGetCurrentLocation}
              disabled={locationLoading}
            >
              {locationLoading ? (
                <ActivityIndicator size="small" color="#3B82F6" />
              ) : (
                <MyLocationIcon size={20} color="#3B82F6" />
              )}
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={tw`w-10 h-10 rounded-full bg-slate-100 items-center justify-center`}
              onPress={() => navigation.navigate('Settings')}
            >
              <SettingsIcon size={20} color="#475569" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Error Message - Only show if we don't have any data */}
      {state.error && !state.weather && (
        <View style={tw`mx-6 mt-4`}>
          <View style={tw`bg-red-50 rounded-2xl p-4 border border-red-200`}>
            <View style={tw`flex-row items-start`}>
              <ErrorIcon size={20} color="#DC2626" />
              <View style={tw`flex-1 ml-3`}>
                <Text style={tw`text-red-800 font-semibold text-sm`}>
                  {state.error}
                </Text>
                <Text style={tw`text-red-600 text-xs mt-1`}>
                  Current location: "{state.settings.location}"
                </Text>
                <View style={tw`flex-row flex-wrap mt-3 -mx-1`}>
                  <TouchableOpacity 
                    onPress={fetchData} 
                    style={tw`bg-red-600 px-4 py-2 rounded-xl mx-1 mb-2`}
                  >
                    <Text style={tw`text-white text-xs font-semibold`}>
                      Retry Location
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={() => tryAlternativeLocation('Bangalore')} 
                    style={tw`bg-slate-600 px-4 py-2 rounded-xl mx-1 mb-2`}
                  >
                    <Text style={tw`text-white text-xs font-semibold`}>
                      Try Bangalore
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    onPress={() => tryAlternativeLocation('New York')} 
                    style={tw`bg-slate-600 px-4 py-2 rounded-xl mx-1 mb-2`}
                  >
                    <Text style={tw`text-white text-xs font-semibold`}>
                      Try New York
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* Content */}
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#3B82F6']}
            tintColor="#3B82F6"
          />
        }
        contentContainerStyle={tw`pb-6`}
        showsVerticalScrollIndicator={false}
      >
        {/* Weather Section */}
        <View style={tw`px-0 mt-4`}>
          {state.weather ? (
            <WeatherCard 
              weather={state.weather} 
              unit={state.settings.temperatureUnit}
            />
          ) : (
            <View style={tw`bg-white rounded-3xl p-8 items-center justify-center shadow-sm border border-slate-100`}>
              <LocationOffIcon size={48} color="#94A3B8" />
              <Text style={tw`text-slate-700 text-lg font-semibold mt-4 text-center`}>
                No weather data available
              </Text>
              <Text style={tw`text-slate-500 text-sm text-center mt-2`}>
                Location: {state.settings.location}
              </Text>
            </View>
          )}
        </View>

        {/* News Section */}
        <View style={tw`px-0 mt-6`}>
          <View style={tw`px-3 flex-row items-center mb-4`}>
            <View style={tw`w-10 h-10 bg-purple-100 rounded-xl items-center justify-center mr-3`}>
              <ArticleIcon size={20} color="#8B5CF6" />
            </View>
            <View>
              <Text style={tw`text-xl font-bold text-slate-900`}>Top Stories</Text>
              <Text style={tw`text-slate-500 text-sm`}>
                {state.news?.length || 0} articles for you
              </Text>
            </View>
          </View>

          {state.news && state.news.length > 0 ? (
            state.news.map((article, index) => (
              <NewsCard 
                key={article.id || index}
                article={article}
                onPress={() => navigation.navigate('Article', { article })}
              />
            ))
          ) : !state.error && (
            <View style={tw`bg-white rounded-3xl p-8 items-center justify-center shadow-sm border border-slate-100`}>
              <ArticleIcon size={48} color="#94A3B8" />
              <Text style={tw`text-slate-700 text-lg font-semibold mt-4 text-center`}>
                No news available
              </Text>
              <Text style={tw`text-slate-500 text-sm text-center mt-2`}>
                Check your settings or try another location
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;