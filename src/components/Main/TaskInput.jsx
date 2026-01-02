import React, { useState } from 'react';
import { Calendar, Clock, Plus, ChevronDown } from 'lucide-react';

const TaskInput = ({ onAddTask, categories = [] }) => {
    const [text, setText] = useState('');
    const [category, setCategory] = useState('Work');
    const [priority, setPriority] = useState('Low');
    const [dueDate, setDueDate] = useState('');
    const [dueTime, setDueTime] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        onAddTask({
            text,
            category,
            priority,
            dueDate,
            dueTime
        });

        // Reset
        setText('');
        setCategory('Work');
        setPriority('Low');
        setDueDate('');
        setDueTime('');
    };

    return (
        <form className="terminal-input-toolbar" onSubmit={handleSubmit}>
            {/* Main Text Input Block */}
            <div className="input-block text-block">
                <span className="prompt-char">{'>'}</span>
                <input
                    type="text"
                    className="term-text-input"
                    placeholder="Enter new task..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
            </div>

            {/* Category Select Block */}
            <div className="input-block select-block">
                <span
                    className="dot"
                    style={{
                        backgroundColor: categories.find(c => c.name === category)?.color || 'var(--accent-green)',
                        boxShadow: `0 0 5px ${categories.find(c => c.name === category)?.color || 'var(--accent-green)'}`
                    }}
                ></span>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="term-select"
                >
                    {categories.map(c => (
                        <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                </select>
                <ChevronDown size={14} className="select-arrow" />
            </div>

            {/* Priority Select Block */}
            <div className="input-block select-block">
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="term-select"
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
                <ChevronDown size={14} className="select-arrow" />
            </div>

            {/* Date Picker Block */}
            <div className="input-block date-block">
                <Calendar size={14} className="input-icon" />
                <input
                    type="date"
                    className="term-date-input"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    placeholder="dd-mm-yyyy"
                />
            </div>

            {/* Time Picker Block */}
            <div className="input-block time-block">
                <Clock size={14} className="input-icon" />
                <input
                    type="time"
                    className="term-time-input"
                    value={dueTime}
                    onChange={(e) => setDueTime(e.target.value)}
                />
            </div>

            {/* Add Button */}
            <button type="submit" className="term-add-btn">
                <Plus size={16} strokeWidth={3} /> ADD
            </button>
        </form>
    );
};

export default TaskInput;
