import React from 'react';

const categoryColors = {
    Personal: '#FF6B6B',
    Work: '#4ECDC4',
    Shopping: '#FFE66D',
    Health: '#1A535C'
};

const TaskItem = ({ task, onToggle, onDelete }) => {
    return (
        <div className={`task-item ${task.completed ? 'completed' : ''}`}>
            <label className="checkbox-container">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                />
                <span className="checkmark"></span>
            </label>

            <div className="task-content">
                <p className="task-text">{task.text}</p>
                <span
                    className="category-label"
                    style={{ backgroundColor: categoryColors[task.category] || '#ccc' }}
                >
                    {task.category}
                </span>
            </div>

            <button className="delete-btn" onClick={() => onDelete(task.id)} aria-label="Delete task">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
            </button>
        </div>
    );
};

export default TaskItem;
