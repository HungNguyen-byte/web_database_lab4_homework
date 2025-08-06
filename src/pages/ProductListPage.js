import products from '../data/products';
import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import ProductFilter from '../components/ProductFilter';
import './ProductListPage.css';

function ProductListPage() {
    const [filter, setFilter] = useState('');

    const filteredProducts = filter
        ? products.filter(p => p.category === filter)
        : products;

    return (
        <div className="product-list-page">
            <h2>Product List</h2>
            <ProductFilter setFilter={setFilter} />
            <div className="product-grid">
                {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
        </div>
    );
}

export default ProductListPage;
