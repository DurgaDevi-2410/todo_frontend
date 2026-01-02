import { Search } from 'lucide-react';

const TopBar = ({ filter, setFilter, searchQuery, setSearchQuery, categories = [], statusFilter, setStatusFilter }) => {
    return (
        <div className="top-bar">
            <div className="top-bar-left">
                {/* Status Tabs: ALL | ACTIVE | COMPLETED */}
                <div className="status-tabs-container">
                    {['ALL', 'ACTIVE', 'COMPLETED'].map(status => (
                        <button
                            key={status}
                            className={`status-tab ${statusFilter === status ? 'active' : ''}`}
                            onClick={() => setStatusFilter(status)}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                {/* Horizontal Category Filter */}
                <div className="category-filter-row">
                    <button
                        className={`cat-pill ${filter === 'All' ? 'active' : ''}`}
                        onClick={() => setFilter('All')}
                    >
                        <span className="pill-dot" style={{ backgroundColor: 'var(--accent-green)' }}></span>
                        ALL
                    </button>
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            className={`cat-pill ${filter === cat.name ? 'active' : ''}`}
                            onClick={() => setFilter(cat.name)}
                        >
                            <span className="pill-dot" style={{ backgroundColor: cat.color }}></span>
                            {cat.name.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>

            <div className="search-wrapper">
                <Search className="search-icon" size={20} />
                <input
                    type="text"
                    placeholder="Search tasks..."
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

        </div>
    );
};

export default TopBar;
