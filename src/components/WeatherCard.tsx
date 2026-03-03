import React from 'react';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Wind } from 'lucide-react';

interface WeatherCardProps {
    temperature: number;
    weatherCode: number;
    isDay: number;
    loading: boolean;
    unit: 'C' | 'F';
}

const getWeatherIcon = (code: number) => {
    // Simple mapping for demo purposes
    if (code === 0) return <Sun size={64} className="text-yellow-400" />;
    if (code >= 1 && code <= 3) return <Cloud size={64} className="text-gray-400" />;
    if (code >= 51 && code <= 67) return <CloudRain size={64} className="text-blue-400" />;
    if (code >= 71 && code <= 77) return <CloudSnow size={64} className="text-white" />;
    if (code >= 95) return <CloudLightning size={64} className="text-yellow-600" />;
    return <Wind size={64} className="text-gray-300" />;
};

const getWeatherDescription = (code: number) => {
    if (code === 0) return 'Clear Sky';
    if (code >= 1 && code <= 3) return 'Cloudy';
    if (code >= 51 && code <= 67) return 'Rainy';
    if (code >= 71 && code <= 77) return 'Snowy';
    if (code >= 95) return 'Thunderstorm';
    return 'Windy';
};

const WeatherCard: React.FC<WeatherCardProps> = ({ temperature, weatherCode, loading, unit }) => {
    if (loading) {
        return <div className="glass-panel" style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="loading-spinner"></div>
        </div>;
    }

    const displayTemp = unit === 'F' ? (temperature * 9 / 5) + 32 : temperature;

    return (
        <div className="glass-panel animate-fade-in" style={{ textAlign: 'center' }}>
            <div style={{ marginBottom: '1rem' }}>
                {getWeatherIcon(weatherCode)}
            </div>
            <h2 style={{ fontSize: '3rem', fontWeight: 'bold', margin: '0.5rem 0' }}>
                {Math.round(displayTemp)}°{unit}
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)' }}>
                {getWeatherDescription(weatherCode)}
            </p>
        </div>
    );
};

export default WeatherCard;
