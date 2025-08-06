import React from 'react';
import './ProductFilter.css';

function ProductFilter({ setFilter }) {
    return (
        <div className="filter-container">
            <label htmlFor="category-select">Filter by Category:</label>
            <select id="category-select" onChange={(e) => setFilter(e.target.value)}>
                <option value="">All Categories</option>
            <option value="Clothing">Clothing</option>
            <option value="Shoes">Shoes</option>
            </select>
        </div>
    );
}

export default ProductFilter;
