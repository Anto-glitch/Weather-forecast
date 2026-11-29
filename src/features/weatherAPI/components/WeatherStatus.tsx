import { Text, View } from 'react-native';

type WeatherStatusProps = {
  isLoading: boolean;
  isError: boolean;
  generationTime?: number;
};

export function WeatherStatus({ isLoading, isError, generationTime }: WeatherStatusProps) {
  const message = isLoading
    ? 'Loading...'
    : isError
      ? 'Error'
      : `Weather App ${generationTime ?? ''}`;

  return (
    <View >
      <Text className="text-xl font-bold text-blue-500">{message}</Text>
    </View>
  );
}
