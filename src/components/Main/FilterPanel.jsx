import React from 'react';

const FILTERS = ['All', 'Work', 'Personal', 'Shopping', 'Health'];
const SORTS = ['Manual', 'Priority', 'Date'];

const FilterPanel = ({ 
  filter, setFilter, 
  sortType, setSortType,
  searchQuery, setSearchQuery 
}) => {
  return (
    <div className="filter-panel-container">
      <div className="search-wrapper full-width">
        <span className="search-icon">🔍</span>
        <input 
          type="text" 
          placeholder="Search by task name..." 
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="filter-controls">
        <div className="filters-scroll">
           {FILTERS.map(f => (
            <button 
              key={f} 
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="sort-wrapper">
          <label className="sort-label">Sort by:</label>
          <select 
            className="sort-select"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            {SORTS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
