import React from 'react';
import './Sidebar.css';

const WeeklyProgress = ({ tasks = [] }) => {
    const completed = tasks.filter(t => t.completed).length;

    return (
        <div className="widget-card progress-widget">
            <h3 className="widget-title">WEEKLY STATS</h3>

            <div className="progress-stats">
                <div>
                    <div className="big-number">{completed}</div>
                    <div className="stats-subtitle">COMPLETED</div>
                </div>
            </div>

            {/* Visual Flair: Scanline or grid decoration could go here if using more complex CSS */}
        </div>
    );
};

export default WeeklyProgress;
