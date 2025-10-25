import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { ForecastDay } from '../store/types';

interface ForecastItemProps {
  forecast: ForecastDay;
  unit: 'celsius' | 'fahrenheit';
}

export const ForecastItem: React.FC<ForecastItemProps> = ({ forecast, unit }) => {
  const unitSymbol = unit === 'celsius' ? '°C' : '°F';

  return (
    <View style={styles.container}>
      <Text variant="bodyMedium" style={styles.date}>
        {forecast.date}
      </Text>
      <Text variant="bodyMedium" style={styles.temperature}>
        {forecast.temperature}{unitSymbol}
      </Text>
      <Text variant="bodyMedium" style={styles.condition}>
        {forecast.condition}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  date: {
    flex: 2
  },
  temperature: {
    flex: 1,
    textAlign: 'center',
    fontWeight: 'bold'
  },
  condition: {
    flex: 2,
    textAlign: 'right'
  }
});