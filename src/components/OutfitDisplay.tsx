import React from 'react';
import { Shirt, Hexagon, Umbrella } from 'lucide-react';
import type { OutfitRecommendation } from '../utils/outfit';

interface OutfitDisplayProps {
    recommendation: OutfitRecommendation | null;
    loading: boolean;
}

const OutfitDisplay: React.FC<OutfitDisplayProps> = ({ recommendation, loading }) => {
    if (loading || !recommendation) return null;

    const getIcon = (name: string) => {
        switch (name) {
            case 'Sun': return <Shirt size={80} color="#fcd34d" />;
            case 'CloudSun': return <Shirt size={80} color="#94a3b8" />; // Hoodie rep
            case 'CloudRain': return <Umbrella size={80} color="#60a5fa" />;
            case 'ThermometerSnowflake': return <Hexagon size={80} color="#38bdf8" />; // Jacket rep
            default: return <Shirt size={80} />;
        }
    };

    return (
        <div className="glass-panel animate-fade-in" style={{ animationDelay: '0.2s', textAlign: 'center' }}>
            <h3 style={{ marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                Recommended Outfit
            </h3>

            <div style={{
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '50%',
                width: '160px',
                height: '160px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem auto',
                boxShadow: '0 0 40px rgba(56, 189, 248, 0.1)'
            }}>
                {getIcon(recommendation.iconName)}
            </div>

            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>
                {recommendation.type.charAt(0).toUpperCase() + recommendation.type.slice(1)}
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: '80%', margin: '0 auto' }}>
                {recommendation.reason}
            </p>
        </div>
    );
};

export default OutfitDisplay;
