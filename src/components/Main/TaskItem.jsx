import React, { useState } from 'react';
import { Edit2, X, Clock, Calendar, GripVertical, Check } from 'lucide-react';

// Map categories to colors
const CAT_COLORS = {
    'Work': 'var(--accent-green)',
    'Personal': 'var(--accent-purple)',
    'Shopping': 'var(--accent-orange)',
    'Health': '#EF4444'
};

const PRIORITY_COLORS = {
    'High': '#EF4444',   // Red
    'Medium': '#F59E0B', // Yellow/Orange
    'Low': '#10B981'     // Green
};

const TaskItem = ({ task, onUpdate, onToggle, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({ ...task });

    const category = task.category || 'Personal';
    const priority = task.priority || 'Low';

    const borderColor = CAT_COLORS[category] || 'gray';
    const priorityColor = PRIORITY_COLORS[priority] || PRIORITY_COLORS['Low'];

    // Check Overdue
    const isOverdue = !task.completed && task.dueDate && (
        new Date(task.dueDate + (task.dueTime ? 'T' + task.dueTime : '')) < new Date()
    );

    const handleSave = () => {
        onUpdate(task.id, editData);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditData({ ...task });
        setIsEditing(false);
    };

    if (isEditing) {
        return (
            <div className="task-item editing-mode">
                <input
                    className="edit-input-text"
                    value={editData.text}
                    onChange={e => setEditData({ ...editData, text: e.target.value })}
                />
                <div className="edit-row">
                    <select
                        className="edit-select"
                        value={editData.category}
                        onChange={e => setEditData({ ...editData, category: e.target.value })}
                    >
                        {Object.keys(CAT_COLORS).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <select
                        className="edit-select"
                        value={editData.priority}
                        onChange={e => setEditData({ ...editData, priority: e.target.value })}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                    <input
                        type="date"
                        className="edit-date"
                        value={editData.dueDate}
                        onChange={e => setEditData({ ...editData, dueDate: e.target.value })}
                    />
                    <input
                        type="time"
                        className="edit-time"
                        value={editData.dueTime}
                        onChange={e => setEditData({ ...editData, dueTime: e.target.value })}
                    />
                </div>
                <div className="edit-actions">
                    <button onClick={handleSave} className="save-btn">Save</button>
                    <button onClick={handleCancel} className="cancel-btn">Cancel</button>
                </div>
            </div>
        );
    }

    const indexStr = (task.index + 1).toString().padStart(2, '0');

    return (
        <div
            className={`task-card ${task.completed ? 'completed' : ''}`}
        >
            <div className="task-index">#{indexStr}</div>

            <div
                className={`terminal-checkbox ${task.completed ? 'checked' : ''}`}
                onClick={() => onToggle(task.id)}
            >
                {task.completed && <Check size={14} strokeWidth={4} />}
            </div>

            <div className="task-content">
                <div className="task-header">
                    <span className="prompt-icon">{'>_'}</span>
                    <span className="task-title">
                        {task.text}
                    </span>
                </div>

                <div className="task-meta-row">
                    <div className="meta-tag">
                        <span className="dot" style={{ backgroundColor: borderColor }}></span>
                        {category.toUpperCase()}
                    </div>

                    <div className={`priority-badge ${priority.toLowerCase()}`}>
                        {priority.toUpperCase()}
                    </div>

                    {task.dueDate && (
                        <div className="meta-time">
                            <Calendar size={12} /> {task.dueDate}
                        </div>
                    )}

                    {/* Action Buttons (Hidden by default, shown on hover?) -> User image doesn't explicitly show them but they need to exist. I will keep them subtle on the right or inline? 
               The image is very clean. Let's put actions on the far right, matching the aesthetic.
           */}
                </div>
            </div>

            <div className="task-actions">
                <button onClick={() => setIsEditing(true)} className="term-btn"><Edit2 size={16} /></button>
                <button onClick={() => onDelete(task.id)} className="term-btn del"><X size={16} /></button>
            </div>
        </div>
    );
};

export default TaskItem;
