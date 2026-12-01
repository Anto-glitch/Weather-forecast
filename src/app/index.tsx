import { View } from 'react-native';
import { useWeather } from '../features/weatherAPI/queries/weatherQuery';
import { WeatherStatus } from '../features/weatherAPI/components/WeatherStatus';
import { useSavedLocation } from '../features/location/hooks/useSavedLocation';
import { LocationTest } from '../features/location/components/LocationTest';

export default function App() {
  const { location, loading, error, refreshLocation } = useSavedLocation();
  const latitude = location?.latitude ?? 52.52;
  const longitude = location?.longitude ?? 13.42;

  const { data, isLoading, isError } = useWeather(latitude, longitude);

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <WeatherStatus
        isLoading={isLoading}
        isError={isError}
        generationTime={data?.generationtime_ms}
      />
      <LocationTest
        location={location}
        loading={loading}
        error={error}
        onRefresh={refreshLocation}
      />
    </View>
  );
}
