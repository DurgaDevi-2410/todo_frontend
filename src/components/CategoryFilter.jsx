import React from 'react';

const categories = ['All', 'Personal', 'Work', 'Shopping', 'Health'];

const CategoryFilter = ({ currentFilter, setFilter }) => {
    return (
        <div className="category-filter">
            {categories.map(cat => (
                <button
                    key={cat}
                    className={`filter-btn ${currentFilter === cat ? 'active' : ''}`}
                    onClick={() => setFilter(cat)}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
};

export default CategoryFilter;
