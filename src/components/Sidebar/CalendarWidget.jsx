import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CalendarWidget = () => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const getDaysInMonth = (year, month) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (year, month) => {
        return new Date(year, month, 1).getDay();
    };

    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);
    // Adjust logic if Sunday (0) needs to be 6, and Mon (1) is 0 for Monday-start calendars.
    // Standard JS getDay() is 0=Sun, 1=Mon.
    // Our layout has Sun first based on previous code.

    const handlePrev = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const handleNext = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const renderDays = () => {
        const days = [];
        // Empty slots for days before start of month
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="date-cell empty"></div>);
        }

        // Actual days
        const today = new Date();
        const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;

        for (let d = 1; d <= daysInMonth; d++) {
            const isToday = isCurrentMonth && today.getDate() === d;
            days.push(
                <div
                    key={d}
                    className={`date-cell ${isToday ? 'active' : ''}`}
                >
                    {d}
                </div>
            );
        }
        return days;
    };

    return (
        <div className="widget-card calendar-widget">
            <div className="calendar-header">
                <button className="nav-btn" onClick={handlePrev}>
                    <ChevronLeft size={16} />
                </button>

                <span className="month-year">
                    {monthNames[month]} <span className="text-muted">{year}</span>
                </span>

                <button className="nav-btn" onClick={handleNext}>
                    <ChevronRight size={16} />
                </button>
            </div>

            <div className="calendar-grid">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                    <div key={d} className="day-label">{d}</div>
                ))}
                {renderDays()}
            </div>
        </div>
    );
};

export default CalendarWidget;
