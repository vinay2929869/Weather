import React, { useState, useEffect } from 'react';
import { 
  ScrollView, 
  View, 
  Text, 
  TouchableOpacity, 
  TextInput, 
  Switch,
  SafeAreaView,
  StatusBar,
  ActivityIndicator
} from 'react-native';
import { useApp } from '../store/store';
import { locationService } from '../services/locationService';
import { 
  BackIcon,
  CheckIcon,
  LocationIcon,
  MyLocationIcon,
  CloudIcon,
  SunIcon,
  ArticleIcon,
  SearchIcon,
  RefreshIcon
} from '../components/CustomIcons';
import tw from 'twrnc';

const newsCategories = [
  'general',
  'business',
  'entertainment',
  'health',
  'science',
  'sports',
  'technology'
];

const popularCities = [
  'Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Kolkata', 'Hyderabad',
  'London', 'New York', 'Tokyo', 'Paris', 'Sydney', 'Dubai',
  'Singapore', 'Berlin', 'Toronto', 'San Francisco', 'Los Angeles'
];

export const SettingsScreen = ({ navigation }) => {
  const { state, dispatch } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCities, setFilteredCities] = useState([]);
  const [loadingNearby, setLoadingNearby] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Track changes to enable Apply button
  useEffect(() => {
    const locationChanged = searchQuery.trim() && searchQuery !== state.settings.location;
    const hasLocation = searchQuery.trim().length > 0;
    setHasChanges(locationChanged || hasLocation);
  }, [searchQuery, state.settings.location]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = popularCities.filter(city =>
        city.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredCities(filtered);
    } else {
      setFilteredCities([]);
    }
  }, [searchQuery]);

  const getCurrentLocation = async () => {
    try {
      setLoadingNearby(true);
      const currentCity = await locationService.getCurrentCity();
      if (currentCity) {
        setSearchQuery(currentCity);
        setHasChanges(true);
      }
    } catch (error) {
      console.error('Error getting current location:', error);
    } finally {
      setLoadingNearby(false);
    }
  };

  const handleSave = () => {
    if (searchQuery.trim()) {
      dispatch({
        type: 'UPDATE_SETTINGS',
        payload: { location: searchQuery.trim() }
      });
    }
    navigation.navigate('Home');
  };

  const toggleTemperatureUnit = () => {
    const newUnit = state.settings.temperatureUnit === 'celsius' ? 'fahrenheit' : 'celsius';
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { temperatureUnit: newUnit }
    });
    setHasChanges(true);
  };

  const toggleNewsCategory = (category) => {
    const currentCategories = [...state.settings.newsCategories];
    const index = currentCategories.indexOf(category);
    
    if (index > -1) {
      currentCategories.splice(index, 1);
    } else {
      currentCategories.push(category);
    }

    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { newsCategories: currentCategories }
    });
    setHasChanges(true);
  };

  // Clear all categories
  const clearAllCategories = () => {
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { newsCategories: [] }
    });
    setHasChanges(true);
  };

  // Reset everything to current location
  const resetToCurrentLocation = async () => {
    try {
      setRefreshing(true);
      const currentCity = await locationService.getCurrentCity();
      
      if (currentCity) {
        // Reset location to current
        setSearchQuery(currentCity);
        
        // Reset categories to default (general only)
        dispatch({
          type: 'UPDATE_SETTINGS',
          payload: { 
            location: currentCity,
            newsCategories: ['general']
          }
        });
        
        setHasChanges(true);
      }
    } catch (error) {
      console.error('Error resetting to current location:', error);
    } finally {
      setRefreshing(false);
    }
  };

  // Refresh all data and navigate to home
  const refreshAllData = async () => {
    try {
      setRefreshing(true);
      
      // Get current location
      const currentCity = await locationService.getCurrentCity();
      
      // Update settings with current location
      if (currentCity) {
        dispatch({
          type: 'UPDATE_SETTINGS',
          payload: { location: currentCity }
        });
      }
      
      // Clear search
      setSearchQuery('');
      setHasChanges(false);
      
      // Navigate to home
      navigation.navigate('Home');
      
    } catch (error) {
      console.error('Error refreshing data:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const selectCity = (city) => {
    setSearchQuery(city);
    setFilteredCities([]);
    setHasChanges(true);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setFilteredCities([]);
    setHasChanges(false);
  };

  const handleSearchChange = (text) => {
    setSearchQuery(text);
    setHasChanges(text.trim().length > 0);
  };

  const isApplyEnabled = hasChanges || searchQuery.trim().length > 0;

  return (
 <SafeAreaView style={tw`flex-1 bg-slate-50`}>
  <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
  
  {/* Modern Header with Both Buttons */}
 <View style={tw`bg-white px-4 py-4 border-b border-slate-100 shadow-sm`}>
  <View style={tw`flex-row items-center justify-between`}>
    {/* Left Side - Back Button and Title */}
    <View style={tw`flex-row items-center flex-1`}>
      <TouchableOpacity 
        style={tw`w-8 h-8 rounded-full bg-slate-100 items-center justify-center mr-3`}
        onPress={() => navigation.goBack()}
      >
        <BackIcon size={18} color="#475569" />
      </TouchableOpacity>
     
    </View>
    
    {/* Right Side - Header Buttons */}
<View style={tw`flex-row items-center space-x-3`}>
  {/* Apply Button */}
  <TouchableOpacity 
    style={[
      tw`px-3 py-2 rounded-full flex-row items-center justify-center`,
      !isApplyEnabled ? tw`bg-slate-200` : tw`bg-blue-500`
    ]}
    onPress={handleSave}
    disabled={!isApplyEnabled}
  >
    <CheckIcon size={16} color={!isApplyEnabled ? '#94A3B8' : '#FFFFFF'} />
    <Text style={[
      tw`ml-1 font-semibold text-sm`,
      !isApplyEnabled ? tw`text-slate-500` : tw`text-white`
    ]}>
      Apply
    </Text>
  </TouchableOpacity>

  {/* Refresh Button */}
  <TouchableOpacity 
    style={tw`px-3 py-2 rounded-full bg-blue-100 flex-row items-center justify-center`}
    onPress={refreshAllData}
    disabled={refreshing}
  >
    {refreshing ? (
      <ActivityIndicator size="small" color="#3B82F6" />
    ) : (
      <>
        <RefreshIcon size={16} color="#3B82F6" />
        <Text style={tw`ml-1 text-blue-600 font-semibold text-sm`}>
          Refresh
        </Text>
      </>
    )}
  </TouchableOpacity>
</View>
  </View>
</View>
  <ScrollView style={tw`flex-1`} showsVerticalScrollIndicator={false}>
    {/* Rest of your content remains the same */}
    <View style={tw`p-3`}>
      {/* Search Card */}
      <View style={tw`bg-white rounded-3xl shadow-sm p-6 mb-6 border border-slate-100`}>
        <View style={tw`flex-row items-center justify-between mb-4`}>
          <Text style={tw`text-lg font-bold text-slate-900`}>📍 Location</Text>
          <View style={tw`flex-row space-x-2`}>
            <TouchableOpacity 
              style={tw`flex-row items-center px-3 py-1.5 bg-slate-100 rounded-full`}
              onPress={getCurrentLocation}
              disabled={loadingNearby}
            >
              {loadingNearby ? (
                <ActivityIndicator size="small" color="#3B82F6" />
              ) : (
                <MyLocationIcon size={16} color="#3B82F6" />
              )}
              <Text style={tw`text-blue-500 text-sm font-medium ml-1`}>
                {loadingNearby ? 'Detecting...' : 'Current'}
              </Text>
            </TouchableOpacity>
            
            {/* Reset to Current Location Button */}
            <TouchableOpacity 
              style={tw`flex-row items-center px-3 py-1.5 bg-green-100 rounded-full`}
              onPress={resetToCurrentLocation}
              disabled={refreshing}
            >
              <RefreshIcon size={14} color="#10B981" />
              <Text style={tw`text-green-600 text-sm font-medium ml-1`}>
                Reset
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Enhanced Search Bar */}
    <View style={tw`mb-4`}>
  <View style={tw`relative`}>
    <View style={tw`absolute left-4 top-0 bottom-0 justify-center z-10`}>
      <SearchIcon size={20} color="#94A3B8" />
    </View>
    <TextInput
      style={tw`bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-10 py-4 text-slate-900 text-base font-medium`}
      value={searchQuery}
      onChangeText={handleSearchChange}
      placeholder="Search city weather & news..."
      placeholderTextColor="#94A3B8"
    />
    {searchQuery.length > 0 && (
      <TouchableOpacity 
        onPress={clearSearch} 
        style={tw`absolute right-4 top-0 bottom-0 justify-center`}
      >
        <View style={tw`w-6 h-6 bg-slate-300 rounded-full items-center justify-center`}>
          <Text style={tw`text-slate-600 text-xs font-bold`}>✕</Text>
        </View>
      </TouchableOpacity>
    )}
  </View>
</View>

        {/* Current Location Display */}
        {state.settings.location && (
          <View style={tw`bg-blue-50 rounded-xl p-3 mb-4 border border-blue-100`}>
            <View style={tw`flex-row items-center justify-between`}>
              <View style={tw`flex-row items-center`}>
                <LocationIcon size={18} color="#3B82F6" />
                <Text style={tw`text-blue-800 text-sm font-medium ml-2`}>
                  Current: <Text style={tw`font-semibold`}>{state.settings.location}</Text>
                </Text>
              </View>
              <Text style={tw`text-blue-600 text-xs`}>
                {state.settings.newsCategories.length} categories
              </Text>
            </View>
          </View>
        )}

        {/* Search Results */}
        {filteredCities.length > 0 && (
          <View style={tw`mb-4`}>
            <Text style={tw`text-slate-700 text-sm font-semibold mb-3`}>Quick matches</Text>
            <View style={tw`flex-row flex-wrap -mx-1`}>
              {filteredCities.map((city) => (
                <TouchableOpacity
                  key={city}
                  style={tw`bg-blue-500 px-4 py-2.5 rounded-xl mx-1 mb-2 shadow-sm`}
                  onPress={() => selectCity(city)}
                >
                  <Text style={tw`text-white text-sm font-semibold`}>
                    {city}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Popular Cities */}
        {!searchQuery && (
          <View>
            <Text style={tw`text-slate-700 text-sm font-semibold mb-3`}>Popular cities</Text>
            <View style={tw`flex-row flex-wrap -mx-1`}>
              {popularCities.slice(0, 8).map((city) => (
                <TouchableOpacity
                  key={city}
                  style={tw`bg-slate-100 px-4 py-2.5 rounded-xl mx-1 mb-2 border border-slate-200`}
                  onPress={() => selectCity(city)}
                >
                  <Text style={tw`text-slate-700 text-sm font-medium`}>
                    {city}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </View>

      {/* Temperature Unit Card */}
      <View style={tw`bg-white rounded-3xl shadow-sm p-6 mb-6 border border-slate-100`}>
        <Text style={tw`text-lg font-bold text-slate-900 mb-4`}>🌡️ Temperature Unit</Text>
        
        <View style={tw`bg-gradient-to-r from-orange-50 to-blue-50 rounded-2xl p-1 border border-slate-200`}>
          <View style={tw`flex-row items-center justify-between p-3`}>
            <View style={tw`flex-row items-center`}>
              <SunIcon size={20} color="#F59E0B" />
              <Text style={tw`text-slate-900 font-semibold ml-2`}>Celsius (°C)</Text>
            </View>
            
            <Switch
              value={state.settings.temperatureUnit === 'fahrenheit'}
              onValueChange={toggleTemperatureUnit}
              trackColor={{ false: '#FDBA74', true: '#60A5FA' }}
              thumbColor="#FFFFFF"
              ios_backgroundColor="#FDBA74"
            />
            
            <View style={tw`flex-row items-center`}>
              <CloudIcon size={20} color="#3B82F6" />
              <Text style={tw`text-slate-900 font-semibold ml-2`}>Fahrenheit (°F)</Text>
            </View>
          </View>
        </View>
        
        <Text style={tw`text-slate-500 text-sm text-center mt-3`}>
          Currently using: <Text style={tw`font-semibold`}>{state.settings.temperatureUnit}</Text>
        </Text>
      </View>
    </View>

    {/* News Categories Section */}
    <View style={tw`px-6 pb-8`}>
      <View style={tw`bg-white rounded-3xl shadow-sm p-6 border border-slate-100`}>
        <View style={tw`flex-row items-center justify-between mb-4`}>
          <View style={tw`flex-row items-center`}>
            <View style={tw`w-10 h-10 bg-purple-100 rounded-xl items-center justify-center mr-3`}>
              <ArticleIcon size={20} color="#8B5CF6" />
            </View>
            <View>
              <Text style={tw`text-lg font-bold text-slate-900`}>News Categories</Text>
              <Text style={tw`text-slate-500 text-sm`}>Choose your interests</Text>
            </View>
          </View>
          
          {/* Clear All Categories Button */}
          {state.settings.newsCategories.length > 0 && (
            <TouchableOpacity 
              style={tw`flex-row items-center px-3 py-1.5 bg-red-100 rounded-full`}
              onPress={clearAllCategories}
            >
              <Text style={tw`text-red-600 text-sm font-medium`}>
                Clear All
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={tw`flex-row flex-wrap -mx-1.5`}>
          {newsCategories.map((category) => {
            const isSelected = state.settings.newsCategories.includes(category);
            return (
              <TouchableOpacity
                key={category}
                style={[
                  tw`px-4 py-3 rounded-2xl mx-1.5 mb-3 flex-row items-center border-2 shadow-sm`,
                  isSelected 
                    ? tw`bg-purple-500 border-purple-500 shadow-purple-200` 
                    : tw`bg-white border-slate-200 shadow-slate-100`
                ]}
                onPress={() => toggleNewsCategory(category)}
              >
                <Text style={[
                  tw`text-sm font-semibold`,
                  isSelected ? tw`text-white` : tw`text-slate-700`
                ]}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Text>
                {isSelected && (
                  <CheckIcon size={16} color="#FFFFFF" style={tw`ml-2`} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={tw`bg-slate-50 rounded-xl p-3 mt-2 border border-slate-200`}>
          <Text style={tw`text-slate-600 text-xs text-center`}>
            {state.settings.newsCategories.length} of {newsCategories.length} categories selected
            {state.settings.newsCategories.length === 0 && ' - General news will be shown'}
          </Text>
        </View>
      </View>
    </View>

    {/* Single Apply Button at Bottom */}
    <View style={tw`px-6 pb-8`}>
      <TouchableOpacity 
        style={[
          tw`py-4 rounded-2xl flex-row items-center justify-center shadow-lg`,
          !isApplyEnabled 
            ? tw`bg-slate-300 border border-slate-400` 
            : tw`bg-blue-600 border border-blue-700 shadow-blue-500/30`
        ]}
        onPress={handleSave}
        disabled={!isApplyEnabled}
        activeOpacity={isApplyEnabled ? 0.8 : 1}
      >
        <CheckIcon size={20} color={!isApplyEnabled ? "#94A3B8" : "#FFFFFF"} />
        <Text style={[
          tw`text-lg font-bold ml-2`,
          !isApplyEnabled ? tw`text-slate-500` : tw`text-white`
        ]}>
          Apply Changes
        </Text>
      </TouchableOpacity>
      
      <Text style={tw`text-slate-400 text-xs text-center mt-3`}>
        {isApplyEnabled ? 'Ready to save your changes' : 'Make changes to enable save'}
      </Text>
    </View>
  </ScrollView>
</SafeAreaView>
  );
};

export default SettingsScreen;