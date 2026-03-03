import React from 'react';

interface UnitToggleProps {
    unit: 'C' | 'F';
    onToggle: () => void;
}

const UnitToggle: React.FC<UnitToggleProps> = ({ unit, onToggle }) => {
    return (
        <button
            onClick={onToggle}
            className="glass-panel"
            style={{
                padding: '0.5rem 1rem',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: 'rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s ease'
            }}
            aria-label={`Switch to ${unit === 'C' ? 'Fahrenheit' : 'Celsius'}`}
        >
            <span>°{unit}</span>
            <span style={{ opacity: 0.6, fontSize: '0.8em' }}>
                / °{unit === 'C' ? 'F' : 'C'}
            </span>
        </button>
    );
};

export default UnitToggle;
