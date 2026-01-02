import React from 'react';
import { Zap } from 'lucide-react';
import CalendarWidget from './CalendarWidget';
import WeeklyProgress from './WeeklyProgress';
import CategoryList from './CategoryList';
import './Sidebar.css';

const Sidebar = ({ tasks, categories, addCategory, updateCategory, deleteCategory, isOpen, toggleOpen }) => {
    return (
        <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
            <div className="logo-area">
                <div className="logo-icon"><Zap size={20} fill="currentColor" /></div>
                <div className="logo-text-col">
                    <h1 className="logo-text">TASKLY</h1>
                    <span className="version-text">v2.0.24</span>
                </div>
            </div>

            <div className="sidebar-content">
                <CalendarWidget />
                <WeeklyProgress tasks={tasks} />
                <CategoryList
                    tasks={tasks}
                    categories={categories}
                    onAddCategory={addCategory}
                    onUpdateCategory={updateCategory}
                    onDeleteCategory={deleteCategory}
                />
            </div>
        </aside>
    );
};

export default Sidebar;
