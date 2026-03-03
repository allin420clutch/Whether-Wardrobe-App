import { useCallback, useEffect, useState } from 'react';
import './App.css';
import WeatherCard from './components/WeatherCard';
import OutfitDisplay from './components/OutfitDisplay';
import UnitToggle from './components/UnitToggle';
import LocationSearch from './components/LocationSearch';
import { getGeoLocation, getWeather, type WeatherData } from './services/weather';
import { getOutfitRecommendation, type OutfitRecommendation } from './utils/outfit';
import { MapPin } from 'lucide-react';

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [recommendation, setRecommendation] = useState<OutfitRecommendation | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [locationName, setLocationName] = useState<string>('Current Location');

  const toggleUnit = () => {
    setUnit(prev => prev === 'C' ? 'F' : 'C');
  };

  const fetchWeather = useCallback(async (lat: number, lon: number, name?: string) => {
    try {
      setLoading(true);
      setError(null);
      const weatherData = await getWeather(lat, lon);
      setWeather(weatherData);
      if (name) setLocationName(name);
    } catch (err) {
      console.error(err);
      setError('Weather service unavailable.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleUseCurrentLocation = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const position = await getGeoLocation();
      await fetchWeather(position.coords.latitude, position.coords.longitude, 'Current Location');
    } catch (err) {
      console.error(err);
      setError('Location access denied.');
      setLoading(false);
    }
  }, [fetchWeather]);

  const handleLocationSelect = useCallback((lat: number, lon: number, name: string) => {
    fetchWeather(lat, lon, name);
  }, [fetchWeather]);

  useEffect(() => {
    handleUseCurrentLocation();
  }, [handleUseCurrentLocation]);

  useEffect(() => {
    if (weather) {
      const rec = getOutfitRecommendation(weather.temperature, weather.weatherCode);
      setRecommendation(rec);
    }
  }, [weather]);

  return (
    <>
      <header className="app-header">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', alignItems: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', marginBottom: '1rem' }}>
            <div className="location-badge">
              <MapPin size={16} className="text-accent" />
              <span className="location-text">{locationName}</span>
            </div>
            <UnitToggle unit={unit} onToggle={toggleUnit} />
          </div>

          <LocationSearch
            onLocationSelect={handleLocationSelect}
            onUseCurrentLocation={handleUseCurrentLocation}
            loading={loading}
          />

          <h1>Weather Wardrobe</h1>
        </div>
      </header>

      <main>
        {error ? (
          <div className="glass-panel error-container">
            <p>{error}</p>
            <button
              className="btn-primary retry-btn"
              onClick={handleUseCurrentLocation}
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            <WeatherCard
              temperature={weather?.temperature || 0}
              weatherCode={weather?.weatherCode || 0}
              isDay={weather?.isDay || 1}
              loading={loading}
              unit={unit}
            />

            {!loading && (
              <OutfitDisplay
                recommendation={recommendation}
                loading={loading}
              />
            )}
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 Weather Wardrobe</p>
      </footer>
    </>
  );
}

export default App;
