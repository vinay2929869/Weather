import axios from 'axios';
import { WeatherData, ForecastDay } from '../store/types';

const WEATHER_API_KEY = 'e913846565a2807f0767bf58a2774ceb';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const weatherService = {
  async getCurrentWeather(location: string, unit: 'celsius' | 'fahrenheit'): Promise<WeatherData> {
    try {
      const response = await axios.get(`${BASE_URL}/weather`, {
        params: {
          q: location,
          appid: WEATHER_API_KEY,
          units: unit === 'celsius' ? 'metric' : 'imperial'
        }
      });

      const forecastResponse = await axios.get(`${BASE_URL}/forecast`, {
        params: {
          q: location,
          appid: WEATHER_API_KEY,
          units: unit === 'celsius' ? 'metric' : 'imperial'
        }
      });

      const forecast: ForecastDay[] = forecastResponse.data.list
        .filter((item: any, index: number) => index % 8 === 0)
        .slice(0, 5)
        .map((item: any) => ({
          date: new Date(item.dt * 1000).toLocaleDateString(),
          temperature: Math.round(item.main.temp),
          condition: item.weather[0].main
        }));

      return {
        temperature: Math.round(response.data.main.temp),
        condition: response.data.weather[0].main,
        description: response.data.weather[0].description,
        city: response.data.name,
        forecast
      };
    } catch (error) {
      throw new Error('Failed to fetch weather data');
    }
  },

  getWeatherCondition(temperature: number, unit: 'celsius' | 'fahrenheit'): 'hot' | 'cold' | 'cool' {
    let tempInCelsius = temperature;
    
    if (unit === 'fahrenheit') {
      tempInCelsius = (temperature - 32) * 5/9;
    }

    if (tempInCelsius > 25) return 'hot';
    if (tempInCelsius < 10) return 'cold';
    return 'cool';
  }
};