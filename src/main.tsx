import React from 'react';
import { createRoot } from 'react-dom/client';
import TimePeriods from './components/TimePeriods/TimePeriods';
import { timePeriodsData } from './data/timePeriodsData';
import './styles/globals.css';

const App: React.FC = () => {
    return (
        <div>
            <TimePeriods data={timePeriodsData} />
        </div>
    );
};

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}