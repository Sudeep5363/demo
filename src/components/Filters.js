/**
 * Filters Component
 * Displays category filter buttons
 */

import React from 'react';

function Filters({ activeCategory, onCategoryChange }) {
  const categories = ['All', 'Casual', 'Formal', 'Party', 'Summer'];

  return (
    <div className="filters">
      <h3>Filter by Category</h3>
      <div className="filter-buttons">
        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Filters;
