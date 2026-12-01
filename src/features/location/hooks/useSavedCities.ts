import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { coordinates, type Coordinates } from '../schemas/coordinatesSchema';
import defaultCities from '../constants/DEFAULT_CITIES.json';

export function useSavedCities() {
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [loading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const ensureDefaultCitiesStored = async () => {
    let defaultCitiesData: string | null;
    try {
      defaultCitiesData = await AsyncStorage.getItem('default-cities');
    } catch (error) {
      console.error('Error occurred while fetching default cities:', error);
      setError(true);
      setIsLoading(false);
      return;
    }
    if (defaultCitiesData === null) {
      const defaultCitiesArray = Object.values(defaultCities.default_cities);
      try {
        await AsyncStorage.setItem('default-cities', JSON.stringify(defaultCitiesArray));
      } catch (error) {
        console.error('Error occurred while setting default cities:', error);
        setError(true);
      }
    }
    setIsLoading(false);
  };

  const findCityById = async (searchedCity: string) => {
    setIsLoading(true);
    setError(false);
    let defaultCitiesArray: string | null = null;
    try {
      defaultCitiesArray = await AsyncStorage.getItem('default-cities');
    } catch (e) {
      console.error('Error occurred while fetching default cities:', e);
      setError(true);
      setIsLoading(false);
      return;
    }
    if (defaultCitiesArray === null) {
      setError(true);
      setIsLoading(false);
      return;
    }
    let parsedCities: { id: string; name: string; latitude: number; longitude: number }[] = [];
    try {
      parsedCities = JSON.parse(defaultCitiesArray);
    } catch (e) {
      console.error('Error occurred while parsing default cities:', e);
      setError(true);
      setIsLoading(false);
      return;
    }
    const foundCity = parsedCities.find((city: { id: string }) => city.id === searchedCity) || null;
    if (foundCity !== null) {
      const foundCoordinates = coordinates.parse({
        latitude: foundCity.latitude,
        longitude: foundCity.longitude,
      });
      setLocation(foundCoordinates);
      setIsLoading(false);
      return;
    }

    let geocodedCity: Location.LocationGeocodedLocation[] = [];
    try {
      geocodedCity = await Location.geocodeAsync(searchedCity);
    } catch (e) {
      console.error('Error occurred while geocoding the city:', e);
      setError(true);
      setIsLoading(false);
      return;
    }
    if (geocodedCity.length === 0) {
      setError(true);
      setIsLoading(false);
      return;
    }

    setLocation(
      coordinates.parse({
        latitude: geocodedCity[0].latitude,
        longitude: geocodedCity[0].longitude,
      }),
    );
    const geocodedCityParsed = {
      id: searchedCity,
      name: searchedCity,
      latitude: geocodedCity[0].latitude,
      longitude: geocodedCity[0].longitude,
    };
    const newDefaultCitiesArray = [...parsedCities, geocodedCityParsed];
    try {
      await AsyncStorage.setItem('default-cities', JSON.stringify(newDefaultCitiesArray));
    } catch (e) {
      console.error('Error occurred while fetching default cities:', e);
      setError(true);
      setIsLoading(false);
      return;
    }
    setIsLoading(false);
  };

  useEffect(() => {
    ensureDefaultCitiesStored();
  }, []);
  return { location, loading, error, findCityById };
}
