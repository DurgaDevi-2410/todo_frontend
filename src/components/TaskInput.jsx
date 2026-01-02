import React, { useState } from 'react';

const categories = ['Personal', 'Work', 'Shopping', 'Health'];

const TaskInput = ({ onAddTask }) => {
    const [text, setText] = useState('');
    const [category, setCategory] = useState('Personal');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        onAddTask(text, category);
        setText('');
        // Keep category as is or reset? Keeping as is is usually better UX for adding multiple tasks.
    };

    return (
        <form className="task-input-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Add a new task..."
                className="task-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <select
                className="category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                ))}
            </select>
            <button type="submit" className="add-btn">Add</button>
        </form>
    );
};

export default TaskInput;
