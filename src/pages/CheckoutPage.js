import React from 'react';
import { useCart } from '../context/CartContext';
import './CheckoutPage.css';

function CheckoutPage() {
    const { cart, removeFromCart, clearCart } = useCart();
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="checkout-page">
            <h2>Checkout</h2>
            {cart.map(item => (
                <div key={item.id} className="cart-item">
                    {item.name} - {item.quantity} x ${item.price}
                    <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
            ))}
            <div className="checkout-total">Total: ${total}</div>
            <button className="checkout-button" onClick={clearCart}>Complete Order</button>
        </div>
    );
}

export default CheckoutPage;
