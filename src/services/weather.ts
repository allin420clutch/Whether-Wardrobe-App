export interface WeatherData {
    temperature: number;
    weatherCode: number;
    isDay: number;
}

export const getWeather = async (lat: number, lon: number): Promise<WeatherData> => {
    try {
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
        );
        const data = await response.json();

        if (!data.current_weather) {
            throw new Error('No weather data found');
        }

        return {
            temperature: data.current_weather.temperature,
            weatherCode: data.current_weather.weathercode,
            isDay: data.current_weather.is_day,
        };
    } catch (error) {
        console.error('Error fetching weather:', error);
        throw error;
    }
};

export interface GeocodingResult {
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
}

export const getCoordinates = async (query: string): Promise<GeocodingResult> => {
    try {
        const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`
        );
        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            throw new Error('Location not found');
        }

        const result = data.results[0];
        return {
            name: result.name,
            latitude: result.latitude,
            longitude: result.longitude,
            country: result.country
        };
    } catch (error) {
        console.error('Error fetching coordinates:', error);
        throw error;
    }
};

export const getGeoLocation = (): Promise<GeolocationPosition> => {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation is not supported by your browser'));
        } else {
            navigator.geolocation.getCurrentPosition(resolve, reject);
        }
    });
};
