export type OutfitType = 't-shirt' | 'hoodie' | 'jacket' | 'raincoat';

export interface OutfitRecommendation {
    type: OutfitType;
    reason: string;
    iconName: string;
}

export const getOutfitRecommendation = (temperature: number, weatherCode: number): OutfitRecommendation => {
    // Weather Codes (WMO):
    // 0: Clear sky
    // 1, 2, 3: Mainly clear, partly cloudy, and overcast
    // 45, 48: Fog
    // 51-55, 61-65, 80-82: Rain
    // 71-77, 85-86: Snow
    // 95-99: Thunderstorm

    const isRaining = [51, 53, 55, 61, 63, 65, 80, 81, 82].includes(weatherCode);
    const isSnowing = [71, 73, 75, 77, 85, 86].includes(weatherCode);

    if (isRaining || isSnowing) {
        return {
            type: 'raincoat',
            reason: isSnowing ? "It's snowing! Stay dry." : "It's raining. Don't forget an umbrella!",
            iconName: 'CloudRain'
        }
    }

    if (temperature >= 22) {
        return {
            type: 't-shirt',
            reason: "It's warm and sunny! Perfect for a T-shirt.",
            iconName: 'Sun'
        };
    } else if (temperature >= 15) {
        return {
            type: 'hoodie',
            reason: "It's a bit chilly. A hoodie is a good choice.",
            iconName: 'CloudSun'
        };
    } else {
        return {
            type: 'jacket',
            reason: "It's cold out there! Bundle up with a warm jacket.",
            iconName: 'ThermometerSnowflake'
        };
    }
};
