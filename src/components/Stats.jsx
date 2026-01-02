import React from 'react';

const Stats = ({ total, done, pending }) => {
    return (
        <div className="stats-container">
            <div className="stat-card">
                <span className="stat-value">{total}</span>
                <span className="stat-label">Total Tasks</span>
            </div>
            <div className="stat-card">
                <span className="stat-value">{done}</span>
                <span className="stat-label">Done</span>
            </div>
            <div className="stat-card">
                <span className="stat-value">{pending}</span>
                <span className="stat-label">Pending</span>
            </div>
        </div>
    );
};

export default Stats;
