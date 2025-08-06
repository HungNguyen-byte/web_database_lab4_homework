import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

function Header() {
    const { cart } = useCart();
    return (
        <header className="header">
            <Link to="/">Home</Link> |
            <Link to="/checkout">Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</Link>
        </header>
    );
}

export default Header;
