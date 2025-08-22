import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = 'ebefed9b4bb9f408acae77a5b494b0f9';

  const getWeatherIcon = (description) => {
    const desc = description.toLowerCase();
    if (desc.includes('sol') || desc.includes('despejado') || desc.includes('clear')) {
      return '☀️';
    } else if (desc.includes('lluvia') || desc.includes('rain')) {
      return '🌧️';
    } else if (desc.includes('nube') || desc.includes('cloud')) {
      return '☁️';
    } else if (desc.includes('nieve') || desc.includes('snow')) {
      return '❄️';
    } else if (desc.includes('tormenta') || desc.includes('storm')) {
      return '⛈️';
    } else if (desc.includes('niebla') || desc.includes('fog') || desc.includes('mist')) {
      return '🌫️';
    }
    return '🌤️';
  };

  const getWeather = async () => {
    if (!city.trim()) {
      Alert.alert('Error', 'Por favor ingresa una ciudad');
      return;
    }

    setLoading(true);
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`
      );

      if (!response.ok) {
        throw new Error('Ciudad no encontrada o error en la API');
      }

      const data = await response.json();
      setWeather(data);
    } catch (error) {
      console.error('Error al obtener el clima:', error);
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6366f1" />
      <LinearGradient
        colors={['#6366f1', '#8b5cf6', '#ec4899']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.appTitle}>🌤️ Clime Search</Text>
            <Text style={styles.subtitle}>Descubre el clima en cualquier ciudad</Text>
          </View>

          {/* Search Card */}
          <View style={styles.searchCard}>
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>🔍</Text>
              <TextInput
                style={styles.input}
                placeholder="Ingresa el nombre de la ciudad..."
                placeholderTextColor="#9ca3af"
                value={city}
                onChangeText={setCity}
                onSubmitEditing={getWeather}
                returnKeyType="search"
              />
            </View>

            <TouchableOpacity
              style={[styles.searchButton, loading && styles.searchButtonDisabled]}
              onPress={getWeather}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <View style={styles.loadingContainer}>
                  <ActivityIndicator size="small" color="#ffffff" />
                  <Text style={styles.searchButtonText}>Buscando...</Text>
                </View>
              ) : (
                <Text style={styles.searchButtonText}>🔍 Buscar Clima</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Weather Result Card */}
          {weather && (
            <View style={styles.weatherCard}>
              {/* City Header */}
              <View style={styles.cityHeader}>
                <Text style={styles.cityName}>{weather.name}</Text>
                <Text style={styles.countryName}>{weather.sys.country}</Text>
              </View>

              {/* Main Weather Info */}
              <View style={styles.mainWeatherInfo}>
                <Text style={styles.weatherIcon}>
                  {getWeatherIcon(weather.weather[0].description)}
                </Text>
                <Text style={styles.temperature}>
                  {Math.round(weather.main.temp)}°C
                </Text>
                <Text style={styles.description}>
                  {weather.weather[0].description.charAt(0).toUpperCase() + 
                   weather.weather[0].description.slice(1)}
                </Text>
              </View>

              {/* Weather Details Grid */}
              <View style={styles.detailsGrid}>
                <View style={styles.detailCard}>
                  <Text style={styles.detailIcon}>🌡️</Text>
                  <Text style={styles.detailLabel}>Sensación</Text>
                  <Text style={styles.detailValue}>
                    {Math.round(weather.main.feels_like)}°C
                  </Text>
                </View>

                <View style={styles.detailCard}>
                  <Text style={styles.detailIcon}>💧</Text>
                  <Text style={styles.detailLabel}>Humedad</Text>
                  <Text style={styles.detailValue}>{weather.main.humidity}%</Text>
                </View>

                <View style={styles.detailCard}>
                  <Text style={styles.detailIcon}>💨</Text>
                  <Text style={styles.detailLabel}>Viento</Text>
                  <Text style={styles.detailValue}>{weather.wind.speed} m/s</Text>
                </View>

                <View style={styles.detailCard}>
                  <Text style={styles.detailIcon}>👁️</Text>
                  <Text style={styles.detailLabel}>Visibilidad</Text>
                  <Text style={styles.detailValue}>
                    {weather.visibility ? `${weather.visibility/1000} km` : 'N/A'}
                  </Text>
                </View>
              </View>

              {/* Additional Info */}
              <View style={styles.additionalInfo}>
                <View style={styles.additionalItem}>
                  <Text style={styles.additionalLabel}>Presión</Text>
                  <Text style={styles.additionalValue}>
                    {weather.main.pressure} hPa
                  </Text>
                </View>
                <View style={styles.additionalItem}>
                  <Text style={styles.additionalLabel}>Min / Max</Text>
                  <Text style={styles.additionalValue}>
                    {Math.round(weather.main.temp_min)}° / {Math.round(weather.main.temp_max)}°
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Powered by OpenWeatherMap API</Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  searchCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    paddingHorizontal: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  inputIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#374151',
  },
  searchButton: {
    backgroundColor: 'rgba(59, 130, 246, 0.8)',
    borderRadius: 20,
    paddingVertical: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  searchButtonDisabled: {
    backgroundColor: 'rgba(59, 130, 246, 0.5)',
  },
  searchButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 25,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    marginBottom: 20,
  },
  cityHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  cityName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  countryName: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  mainWeatherInfo: {
    alignItems: 'center',
    marginBottom: 25,
  },
  weatherIcon: {
    fontSize: 80,
    marginBottom: 10,
  },
  temperature: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#ffffff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  description: {
    fontSize: 20,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 5,
    fontWeight: '500',
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  detailCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    width: '48%',
    marginBottom: 10,
  },
  detailIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  additionalInfo: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  additionalItem: {
    alignItems: 'center',
  },
  additionalLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  additionalValue: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
  },
});