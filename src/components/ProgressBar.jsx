import React from 'react';

const ProgressBar = ({ percentage }) => {
    return (
        <div className="progress-container">
            <div className="progress-header">
                <span className="progress-title">Progress</span>
                <span className="progress-percentage">{Math.round(percentage)}%</span>
            </div>
            <div className="progress-bar-bg">
                <div
                    className="progress-bar-fill"
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
};

export default ProgressBar;
