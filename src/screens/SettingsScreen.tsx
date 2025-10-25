import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Appbar, Text, TextInput, Switch, List, Button, Chip } from 'react-native-paper';
import { useApp } from '../store/store';

const newsCategories = [
  'general',
  'business',
  'entertainment',
  'health',
  'science',
  'sports',
  'technology'
];

export const SettingsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { state, dispatch } = useApp();
  const [location, setLocation] = useState(state.settings.location);

  const handleSave = () => {
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { location }
    });
    navigation.goBack();
  };

  const toggleTemperatureUnit = () => {
    const newUnit = state.settings.temperatureUnit === 'celsius' ? 'fahrenheit' : 'celsius';
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { temperatureUnit: newUnit }
    });
  };

  const toggleNewsCategory = (category: string) => {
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
  };

  return (
    <ScrollView style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Settings" />
        <Appbar.Action icon="content-save" onPress={handleSave} />
      </Appbar.Header>

      <List.Section>
        <List.Subheader>Weather Settings</List.Subheader>
        
        <List.Item
          title="Location"
          description="Enter your city name"
          right={() => (
            <TextInput
              style={styles.textInput}
              value={location}
              onChangeText={setLocation}
              mode="outlined"
              dense
            />
          )}
        />

        <List.Item
          title="Temperature Unit"
          description={`Current: ${state.settings.temperatureUnit}`}
          right={() => (
            <Switch
              value={state.settings.temperatureUnit === 'fahrenheit'}
              onValueChange={toggleTemperatureUnit}
            />
          )}
        />
      </List.Section>

      <List.Section>
        <List.Subheader>News Categories</List.Subheader>
        <Text style={styles.categoryDescription}>
          Select categories you're interested in (affects news when weather-based filtering is unavailable)
        </Text>
        
        <ScrollView 
          horizontal 
          style={styles.chipContainer}
          showsHorizontalScrollIndicator={false}
        >
          {newsCategories.map((category) => (
            <Chip
              key={category}
              selected={state.settings.newsCategories.includes(category)}
              onPress={() => toggleNewsCategory(category)}
              style={styles.chip}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Chip>
          ))}
        </ScrollView>
      </List.Section>

      <Button 
        mode="contained" 
        onPress={handleSave}
        style={styles.saveButton}
      >
        Save Settings
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  textInput: {
    width: 150,
    height: 40
  },
  categoryDescription: {
    paddingHorizontal: 16,
    paddingBottom: 8,
    color: '#666',
    fontSize: 14
  },
  chipContainer: {
    paddingHorizontal: 8,
    marginBottom: 16
  },
  chip: {
    marginHorizontal: 4
  },
  saveButton: {
    margin: 16,
    marginTop: 32
  }
});