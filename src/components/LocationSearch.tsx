import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

interface LocationSearchProps {
    onLocationSelect: (lat: number, lon: number, name: string) => void;
    onUseCurrentLocation: () => void;
    loading: boolean;
}

import { getCoordinates } from '../services/weather';

const LocationSearch: React.FC<LocationSearchProps> = ({ onLocationSelect, onUseCurrentLocation, loading }) => {
    const [query, setQuery] = useState('');
    const [searchLoading, setSearchLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setSearchLoading(true);
        setError(null);

        try {
            const result = await getCoordinates(query);
            onLocationSelect(result.latitude, result.longitude, result.name);
            setQuery('');
        } catch (err) {
            console.error(err);
            setError('Location not found. Please try again.');
        } finally {
            setSearchLoading(false);
        }
    };

    return (
        <div className="location-search-container glass-panel" style={{ padding: '0.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1rem', width: '100%', maxWidth: '500px' }}>
            <form onSubmit={handleSearch} style={{ display: 'flex', flex: 1, gap: '0.5rem' }}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search city..."
                    className="glass-input"
                    style={{
                        flex: 1,
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.5rem 1rem',
                        color: 'white',
                        outline: 'none'
                    }}
                    disabled={loading || searchLoading}
                />
                <button
                    type="submit"
                    className="btn-icon"
                    disabled={loading || searchLoading || !query.trim()}
                    style={{
                        background: 'rgba(255, 255, 255, 0.2)',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '0.5rem',
                        cursor: 'pointer',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    <Search size={20} />
                </button>
            </form>
            <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.2)', margin: '0 0.25rem' }}></div>
            <button
                type="button"
                onClick={onUseCurrentLocation}
                className="btn-icon"
                title="Use Current Location"
                disabled={loading || searchLoading}
                style={{
                    background: 'rgba(255, 255, 255, 0.2)',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '0.5rem',
                    cursor: 'pointer',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                <MapPin size={20} />
            </button>

            {error && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    background: 'rgba(220, 38, 38, 0.9)',
                    padding: '0.5rem',
                    borderRadius: '8px',
                    fontSize: '0.8rem',
                    marginTop: '0.25rem',
                    textAlign: 'center',
                    zIndex: 10
                }}>
                    {error}
                </div>
            )}
        </div>
    );
};

export default LocationSearch;
