import { Button, Text, TextInput, View } from 'react-native';
import type { Coordinates } from '../schemas/coordinatesSchema';
import { useSavedCities } from '../hooks/useSavedCities';
import { useState } from 'react';

type LocationTestProps = {
  location: Coordinates | null;
  loading: boolean;
  error: boolean;
  onRefresh: () => Promise<void>;
};

export function LocationTest({ location, loading, error, onRefresh }: LocationTestProps) {
  const {
    location: cityLocation,
    loading: cityLoading,
    error: cityError,
    findCityById,
  } = useSavedCities();
  const [textInputValue, setTextInputValue] = useState('');

  const buttonTitle = loading
    ? 'Getting location...'
    : error
      ? 'Could not get location'
      : location
        ? 'Location found'
        : 'Get my location';

  return (
    <View>
      <Button title={buttonTitle} onPress={onRefresh} disabled={loading} />
      <TextInput
        onChangeText={setTextInputValue}
        onSubmitEditing={() => findCityById(textInputValue)}
        placeholder="Enter city name"
      />
      <Text>
        {location
          ? `Latitude: ${location.latitude}, Longitude: ${location.longitude}`
          : 'No location available'}
      </Text>

      <Text>
        {cityLoading ? 'Getting city location...' : cityError ? 'Could not get city location' : ''}
        {cityLocation
          ? `Latitude: ${cityLocation.latitude}, Longitude: ${cityLocation.longitude}`
          : 'No location available'}
      </Text>
    </View>
  );
}
