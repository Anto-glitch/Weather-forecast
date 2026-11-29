import { useState } from 'react';
import * as Location from 'expo-location';
import { Button, Text, View } from 'react-native';
import { useWeather } from '../features/weatherAPI/queries/weatherQuery';
import { WeatherStatus } from '../features/weatherAPI/components/WeatherStatus';
import { getCurrentLocation } from '../features/location/api/getCurrentLocation';

export default function App() {
  
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const altitude = location?.coords.altitude ?? 52.52;
  const longitude = location?.coords.longitude ?? 13.42;

  const { data, isLoading, isError } = useWeather(altitude, longitude);
  const handleGetCurrentLocation = async () => {
    const currentLocation = await getCurrentLocation();
    if (currentLocation) {
      setLocation(currentLocation);
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <WeatherStatus
        isLoading={isLoading}
        isError={isError}
        generationTime={data?.generationtime_ms}
      />
      <Button title="Get my location" onPress={handleGetCurrentLocation} />
      <Text>{altitude} {longitude}</Text>
    </View>
  );
}
