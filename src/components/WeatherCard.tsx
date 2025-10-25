import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';
import { WeatherData } from '../store/types';

interface WeatherCardProps {
  weather: WeatherData;
  unit: 'celsius' | 'fahrenheit';
}

export const WeatherCard: React.FC<WeatherCardProps> = ({ weather, unit }) => {
  const unitSymbol = unit === 'celsius' ? '°C' : '°F';

  return (
    <Card style={styles.card}>
      <Card.Content>
        <Text variant="titleLarge" style={styles.city}>
          {weather.city}
        </Text>
        <Text variant="headlineMedium" style={styles.temperature}>
          {weather.temperature}{unitSymbol}
        </Text>
        <Text variant="bodyMedium" style={styles.condition}>
          {weather.condition} - {weather.description}
        </Text>
        
        <View style={styles.forecast}>
          <Text variant="titleMedium" style={styles.forecastTitle}>
            5-Day Forecast
          </Text>
          {weather.forecast.map((day, index) => (
            <View key={index} style={styles.forecastItem}>
              <Text variant="bodyMedium">{day.date}</Text>
              <Text variant="bodyMedium">{day.temperature}{unitSymbol}</Text>
              <Text variant="bodyMedium">{day.condition}</Text>
            </View>
          ))}
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 16,
    elevation: 4
  },
  city: {
    textAlign: 'center',
    marginBottom: 8
  },
  temperature: {
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 8
  },
  condition: {
    textAlign: 'center',
    marginBottom: 16,
    color: '#666'
  },
  forecast: {
    marginTop: 16
  },
  forecastTitle: {
    marginBottom: 12,
    fontWeight: 'bold'
  },
  forecastItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  }
});