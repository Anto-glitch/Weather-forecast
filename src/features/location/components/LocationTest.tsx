import { Button, Text, View } from 'react-native';
import type { Coordinates } from '../schemas/coordinatesSchema';

type LocationTestProps = {
  location: Coordinates | null;
  loading: boolean;
  error: boolean;
  onRefresh: () => Promise<void>;
};

export function LocationTest({ location, loading, error, onRefresh }: LocationTestProps) {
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
      <Text>
        {location
          ? `Latitude: ${location.latitude}, Longitude: ${location.longitude}`
          : 'No location available'}
      </Text>
    </View>
  );
}
