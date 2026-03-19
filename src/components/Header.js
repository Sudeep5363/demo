/**
 * Header Component
 * Displays navigation, search bar, and cart icon
 */

import React from 'react';

function Header({ cartCount, onSearch, onCartClick }) {
  const handleSearchChange = (e) => {
    onSearch(e.target.value);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>Dress Collection</h1>
        </div>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search for dresses..."
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>

        <div className="cart-icon" onClick={onCartClick}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </div>
      </div>
    </header>
  );
}

export default Header;
