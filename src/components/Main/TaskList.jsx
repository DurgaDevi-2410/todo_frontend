import React, { useState } from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, onUpdate, onToggle, onDelete, moveTask, sortType }) => {
    const [draggedIndex, setDraggedIndex] = useState(null);

    const handleDragStart = (e, index) => {
        if (sortType !== 'Manual') return;
        setDraggedIndex(index);
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", index); // Required for Firefox
    };

    const handleDragOver = (e, index) => {
        if (sortType !== 'Manual') return;
        e.preventDefault();
    };

    const handleDrop = (e, dropIndex) => {
        if (sortType !== 'Manual') return;
        e.preventDefault();
        if (draggedIndex === null || draggedIndex === dropIndex) return;
        moveTask(draggedIndex, dropIndex);
        setDraggedIndex(null);
    };

    if (tasks.length === 0) {
        return (
            <div style={{
                color: 'var(--text-muted)',
                textAlign: 'center',
                marginTop: '60px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px'
            }}>
                <div style={{ fontSize: '16px' }}>No tasks found.</div>
                <div style={{ fontSize: '14px', opacity: 0.6 }}>Add a new task to get started!</div>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map((task, index) => (
                <div
                    key={task.id}
                    draggable={sortType === 'Manual'}
                    onDragStart={(e) => handleDragStart(e, index)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDrop={(e) => handleDrop(e, index)}
                >
                    <TaskItem
                        task={{ ...task, index }}
                        onUpdate={onUpdate}
                        onToggle={onToggle}
                        onDelete={onDelete}
                    />
                </div>
            ))}
        </div>
    );
};

export default TaskList;
