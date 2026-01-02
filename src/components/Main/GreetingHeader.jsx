import React from 'react';
import { Zap, Scan } from 'lucide-react';

const GreetingHeader = () => {
    const [now, setNow] = React.useState(new Date());

    React.useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 60000); // Update every minute
        return () => clearInterval(timer);
    }, []);

    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    const dateStr = now.toLocaleDateString('en-US', options);

    const hour = now.getHours();
    let greeting = 'GOOD_MORNING';
    if (hour >= 12 && hour < 17) greeting = 'GOOD_AFTERNOON';
    else if (hour >= 17) greeting = 'GOOD_EVENING';

    return (
        <div className="greeting-header">
            <div className="system-status">
                <Scan size={14} color="var(--accent-green)" />
                <span>SYSTEM.DATE: {dateStr.replace(/-/g, '.')} | STATUS: ONLINE</span>
            </div>

            <h1 className="greeting-title">
                {greeting} <Zap size={28} className="neon-icon" fill="currentColor" />
            </h1>

            <p className="greeting-subtitle">
                // Initialize task management protocol
            </p>
        </div>
    );
};

export default GreetingHeader;
