import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { coordinates, type Coordinates } from '../schemas/coordinatesSchema';
import { getCurrentLocation } from '../api/getCurrentLocation';

export function useSavedLocation() {
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [loading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadFromStorage = async () => {
    try {
      const jsonLocation = await AsyncStorage.getItem('latest-coordinates');
      if (jsonLocation === null) {
        return;
      }
      const parsedLocation = coordinates.parse(JSON.parse(jsonLocation));
      setLocation(parsedLocation);
    } catch (e) {
      setError(true);
      console.log('error with reading data', e);
    }finally{
        setIsLoading(false);
    }
  };

  const updateStorage = useCallback(async () => {
    setIsLoading(true);
    setError(false);
    let newLocation: Coordinates | null = null;
    try{
      newLocation = await getCurrentLocation();
    }catch(e){
        setError(true);
        setIsLoading(false);
        console.log("failed to get location", e);
        return;
    }
    if (newLocation == null) {
      setError(true);
      setIsLoading(false);
      return;
    }
    setLocation(newLocation);
    const loc = JSON.stringify(newLocation);
    try {
      await AsyncStorage.setItem('latest-coordinates', loc);
    } catch (e) {
      setError(true);  
      console.log('errors with storing data', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    async function init() {
      await loadFromStorage();
      await updateStorage();
    }
    init();
  }, [updateStorage]);

  return {
    location,
    loading,
    error,
    refreshLocation: updateStorage,
  };
}
