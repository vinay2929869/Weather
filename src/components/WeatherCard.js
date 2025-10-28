import React from 'react';
import { View } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { CloudIcon, HumidityIcon, MistIcon, RainIcon, SnowIcon, SunIcon, ThunderstormIcon, WindIcon } from './CustomIcons';
import tw from 'twrnc';

const WeatherIcon = ({ condition, size = 24, color = '#000' }) => {
  const getIconComponent = () => {
    const iconProps = { size, color };
    
    switch (condition.toLowerCase()) {
      case 'clear':
      case 'sunny':
        return <SunIcon {...iconProps} />;
      
      case 'rain':
      case 'rainy':
      case 'drizzle':
      case 'shower rain':
        return <RainIcon {...iconProps} />;
      
      case 'clouds':
      case 'cloudy':
      case 'overcast':
        return <CloudIcon {...iconProps} />;
      
      case 'snow':
        return <SnowIcon {...iconProps} />;
      
      case 'thunderstorm':
        return <ThunderstormIcon {...iconProps} />;
      
      case 'mist':
      case 'fog':
      case 'haze':
        return <MistIcon {...iconProps} />;
      
      case 'wind':
      case 'windy':
        return <WindIcon {...iconProps} />;
      
      case 'humidity':
        return <HumidityIcon {...iconProps} />;
      
      default:
        return <CloudIcon {...iconProps} />;
    }
  };

  return (
    <View style={tw`items-center justify-center`}>
      {getIconComponent()}
    </View>
  );
};

export const WeatherCard = ({ weather, unit }) => {
  const unitSymbol = unit === 'celsius' ? '°C' : '°F';

  // Get gradient background based on weather condition
  const getWeatherGradient = (condition) => {
    const conditionLower = condition.toLowerCase();
    
    if (conditionLower.includes('clear') || conditionLower.includes('sunny')) {
      return 'bg-gradient-to-br from-yellow-100 to-orange-50';
    } else if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
      return 'bg-gradient-to-br from-blue-100 to-indigo-50';
    } else if (conditionLower.includes('cloud')) {
      return 'bg-gradient-to-br from-slate-100 to-blue-50';
    } else if (conditionLower.includes('snow')) {
      return 'bg-gradient-to-br from-cyan-50 to-blue-100';
    } else if (conditionLower.includes('thunder')) {
      return 'bg-gradient-to-br from-purple-100 to-indigo-100';
    } else {
      return 'bg-gradient-to-br from-slate-50 to-blue-50';
    }
  };

  return (
    <View style={tw`mx-4`}>
      <Card style={tw`rounded-3xl shadow-lg border border-slate-200 overflow-hidden`}>
        {/* Weather Gradient Background */}
        <View style={tw`${getWeatherGradient(weather.condition)}`}>
          <Card.Content style={tw`p-6`}>
            
            {/* Current Weather Header */}
            <View style={tw`flex-row items-center justify-between mb-6`}>
              <View style={tw`flex-1`}>
                <Text style={tw`text-slate-600 text-sm font-medium mb-1`}>Current Weather</Text>
                <Text style={tw`text-2xl font-bold text-slate-900 mb-2`}>
                  {weather.city}
                </Text>
                <Text style={tw`text-slate-500 text-sm`}>
                  {weather.condition} • {weather.description}
                </Text>
              </View>
              
              <View style={tw`items-center`}>
                <WeatherIcon 
                  condition={weather.condition} 
                  size={80} 
                  color="#3B82F6" 
                />
                <Text style={tw`text-4xl font-bold text-slate-900 mt-2`}>
                  {weather.temperature}{unitSymbol}
                </Text>
              </View>
            </View>

            {/* Weather Stats */}
            <View style={tw`bg-white/80 rounded-2xl p-4 mb-6 border border-white/50`}>
              <View style={tw`flex-row justify-between`}>
                {weather.humidity && (
                  <View style={tw`items-center flex-1`}>
                    <View style={tw`flex-row items-center mb-2`}>
                      <WeatherIcon condition="humidity" size={20} color="#64748B" />
                      <Text style={tw`text-slate-600 text-sm font-medium ml-2`}>
                        Humidity
                      </Text>
                    </View>
                    <Text style={tw`text-slate-900 text-lg font-bold`}>
                      {weather.humidity}%
                    </Text>
                  </View>
                )}
                
                {weather.windSpeed && (
                  <View style={tw`items-center flex-1 border-l border-slate-200`}>
                    <View style={tw`flex-row items-center mb-2`}>
                      <WeatherIcon condition="wind" size={20} color="#64748B" />
                      <Text style={tw`text-slate-600 text-sm font-medium ml-2`}>
                        Wind
                      </Text>
                    </View>
                    <Text style={tw`text-slate-900 text-lg font-bold`}>
                      {weather.windSpeed} km/h
                    </Text>
                  </View>
                )}

                {/* Feels Like */}
                <View style={tw`items-center flex-1 border-l border-slate-200`}>
                  <Text style={tw`text-slate-600 text-sm font-medium mb-2`}>
                    Feels Like
                  </Text>
                  <Text style={tw`text-slate-900 text-lg font-bold`}>
                    {weather.temperature}{unitSymbol}
                  </Text>
                </View>
              </View>
            </View>

            {/* 5-Day Forecast */}
            <View>
              <View style={tw`flex-row items-center mb-4`}>
                <Text style={tw`text-slate-900 text-lg font-bold flex-1`}>
                  5-Day Forecast
                </Text>
                <Text style={tw`text-slate-500 text-sm`}>
                  Next 5 days
                </Text>
              </View>

              {weather.forecast.map((day, index) => (
                <View 
                  key={index} 
                  style={[
                    tw`flex-row items-center py-3`,
                    index < weather.forecast.length - 1 && tw`border-b border-slate-100`
                  ]}
                >
                  {/* Weather Icon */}
                  <View style={tw`w-12 items-center`}>
                    <WeatherIcon 
                      condition={day.condition} 
                      size={28} 
                      color="#475569" 
                    />
                  </View>

                  {/* Date */}
                  <View style={tw`flex-1 ml-3`}>
                    <Text style={tw`text-slate-700 font-medium text-sm`}>
                      {day.date}
                    </Text>
                  </View>

                  {/* Temperature */}
                  <View style={tw`w-16 items-center`}>
                    <Text style={tw`text-slate-900 font-bold text-base`}>
                      {day.temperature}{unitSymbol}
                    </Text>
                  </View>

                  {/* Condition */}
                  <View style={tw`flex-1 items-end`}>
                    <Text style={tw`text-slate-600 text-sm`}>
                      {day.condition}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </Card.Content>
        </View>
      </Card>
    </View>
  );
};

export default WeatherCard;