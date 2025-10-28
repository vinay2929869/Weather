import { PermissionsAndroid, Platform } from 'react-native';
import Geolocation from 'react-native-geolocation-service';

export const locationService = {

  async requestLocationPermission() {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'This app needs access to your location to show local weather.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {

        return false;
      }
    }
    return true; // iOS handles permissions differently
  },


  getCurrentPosition() {
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => {
          resolve(position);
        },
        (error) => {
          reject(error);
        },
        { 
          enableHighAccuracy: true, 
          timeout: 15000, 
          maximumAge: 10000 
        }
      );
    });
  },



  async getCityNameFromCoords(lat, lon) {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=e913846565a2807f0767bf58a2774ceb`
      );
      const data = await response.json();
      if (data && data.length > 0) {
        return {
          city: data[0].name,
          country: data[0].country,
          state: data[0].state
        };
      }
      return null;
    } catch (error) {
      return null;
    }
  },

  async getCurrentLocation() {
    try {
      const hasPermission = await this.requestLocationPermission();
      
      if (!hasPermission) {
        throw new Error('Location permission denied');
      }

      const position = await this.getCurrentPosition();
      const { latitude, longitude } = position.coords;

      const locationInfo = await this.getCityNameFromCoords(latitude, longitude);
      
      return locationInfo;
    } catch (error) {
      throw new Error('Unable to get current location');
    }
  },

  async getCurrentCity() {
    try {
      const locationInfo = await this.getCurrentLocation();
      return locationInfo ? locationInfo.city : null;
    } catch (error) {
      throw error;
    }
  }
};
