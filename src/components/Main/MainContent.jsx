import React, { useState } from 'react';
import { Plus, Trash2, Calendar, Clock, BarChart2, Bell, RefreshCw, ChevronDown, Menu, LogOut } from 'lucide-react';
import GreetingHeader from './GreetingHeader';
import TopBar from './TopBar';
import TaskInput from './TaskInput';
import TaskList from './TaskList';
import './Main.css';

const MainContent = ({
    tasks, allTasksRaw, addTask, updateTask, toggleTask, deleteTask,
    clearCompleted, sortType, setSortType, moveTask, filter, setFilter,
    categories, toggleSidebar, logoutUser
}) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [isInputExpanded, setIsInputExpanded] = useState(false);

    const filteredTasks = tasks.filter(task => {
        const matchesCategory = filter === 'All' || task.category === filter;
        const matchesSearch = task.text.toLowerCase().includes(searchQuery.toLowerCase());

        let matchesStatus = true;
        if (statusFilter === 'ACTIVE') matchesStatus = !task.completed;
        if (statusFilter === 'COMPLETED') matchesStatus = task.completed;

        return matchesCategory && matchesSearch && matchesStatus;
    });

    // Stats for "Today"
    const todayStr = new Date().toISOString().split('T')[0];
    const todaysTasks = tasks.filter(t => t.dueDate === todayStr || t.date === todayStr);
    const todaysCompleted = todaysTasks.filter(t => t.completed).length;

    return (
        <main className="main-content">
            {/* Mobile Header */}
            <header className="mobile-header mobile-only">
                <button className="menu-toggle" onClick={toggleSidebar}>
                    <Menu size={24} />
                </button>
                <div className="mobile-logo">TASKLY</div>
                <button className="mobile-logout" onClick={logoutUser}>
                    <LogOut size={20} />
                </button>
            </header>

            <div className="content-header-row">
                <GreetingHeader />
                <button className="logout-btn desktop-only" onClick={logoutUser}>
                    <LogOut size={16} style={{ marginRight: '8px' }} /> Logout
                </button>
            </div>

            <TopBar
                filter={filter}
                setFilter={setFilter}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                categories={categories}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
            />

            {/* Advanced Sort Control could be here or inside TopBar. Image doesn't show it explicitly.
          I'll add a small "Sort" text dropdown near the list header if needed, but for now stick to image.
      */}

            <div className="task-section">
                <TaskInput onAddTask={addTask} categories={categories} />

                <div className="tasks-header-row">
                    <span className="tasks-label">
                        <span style={{ color: 'var(--accent-green)', fontWeight: 'bold' }}>{'>_'}</span> TASKS.TODAY: <span className="highlight">{todaysCompleted}/{todaysTasks.length}</span> COMPLETED
                    </span>
                    <div className="controls-row">
                        {/* Small Sort toggle */}
                        <select
                            value={sortType}
                            onChange={e => setSortType(e.target.value)}
                            className="sort-select"
                        >
                            <option value="Manual">Sort: Manual</option>
                            <option value="Priority">Sort: Priority</option>
                            <option value="Date">Sort: Date</option>
                        </select>

                        <button className="clear-btn" onClick={clearCompleted}>
                            Clear Completed
                        </button>
                    </div>
                </div>

                <TaskList
                    tasks={filteredTasks}
                    onUpdate={updateTask}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                    moveTask={moveTask}
                    sortType={sortType}
                />
            </div>
        </main>
    );
};

export default MainContent;
