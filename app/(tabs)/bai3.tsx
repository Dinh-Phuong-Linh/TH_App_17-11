import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type WeatherData = {
  city: string;
  country?: string;
  temperature: number;
  windspeed: number;
};

export default function Bai3Screen() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFetchWeather = async () => {
    const trimmedCity = city.trim();
    if (!trimmedCity) {
      setError('Vui lòng nhập tên thành phố.');
      setWeather(null);
      return;
    }

    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          trimmedCity,
        )}&count=1&language=vi&format=json`,
      );

      if (!geoResponse.ok) {
        throw new Error('Không thể tìm thành phố.');
      }

      const geoData = await geoResponse.json();
      const location = geoData?.results?.[0];

      if (!location) {
        setError('Không tìm thấy thành phố phù hợp.');
        return;
      }

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current_weather=true`,
      );

      if (!weatherResponse.ok) {
        throw new Error('Không thể lấy dữ liệu thời tiết.');
      }

      const weatherData = await weatherResponse.json();
      const currentWeather = weatherData?.current_weather;

      if (!currentWeather) {
        setError('Không có dữ liệu thời tiết cho khu vực này.');
        return;
      }

      setWeather({
        city: location.name,
        country: location.country,
        temperature: currentWeather.temperature,
        windspeed: currentWeather.windspeed,
      });
    } catch (fetchError) {
      console.error('Weather fetch failed', fetchError);
      setError('Đã xảy ra lỗi, vui lòng thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bài 3: Ứng dụng thời tiết</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập tên thành phố"
        placeholderTextColor="#9ca3af"
        value={city}
        onChangeText={setCity}
        autoCapitalize="words"
        returnKeyType="search"
        onSubmitEditing={handleFetchWeather}
      />
      <Pressable
        style={({ pressed }) => [styles.button, pressed ? styles.buttonPressed : undefined]}
        onPress={handleFetchWeather}
        disabled={loading}>
        <Text style={styles.buttonText}>Xem thời tiết</Text>
      </Pressable>

      {loading && <Text style={styles.statusText}>Đang tải...</Text>}
      {error && !loading && <Text style={[styles.statusText, styles.errorText]}>{error}</Text>}

      {weather && !loading && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>
            {weather.city}
            {weather.country ? `, ${weather.country}` : ''}
          </Text>
          <Text style={styles.resultText}>Nhiệt độ hiện tại: {weather.temperature}°C</Text>
          <Text style={styles.resultText}>Tốc độ gió: {weather.windspeed} km/h</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    backgroundColor: '#f9fafb',
    gap: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
    color: '#111827',
  },
  button: {
    alignSelf: 'center',
    minWidth: 180,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 999,
    backgroundColor: '#2563eb',
    shadowColor: '#000000',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 6,
  },
  buttonPressed: {
    backgroundColor: '#1d4ed8',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  statusText: {
    fontSize: 16,
    color: '#4b5563',
    textAlign: 'center',
  },
  errorText: {
    color: '#dc2626',
  },
  resultContainer: {
    marginTop: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    gap: 8,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  resultText: {
    fontSize: 16,
    color: '#1f2937',
  },
});
