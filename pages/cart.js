import Link from 'next/link';
import Header from '../components/Header';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function Cart() {
    const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart();
    const [checkoutStep, setCheckoutStep] = useState(0);

    if (cart.length === 0 && checkoutStep === 0) {
        return (
            <>
                <Header />
                <main className="container">
                    <h1>Shopping Cart</h1>
                    <div className="empty-cart">
                        <p>Your cart is empty</p>
                        <Link href="/products" className="btn-primary">
                            Continue Shopping
                        </Link>
                    </div>
                </main>
            </>
        );
    }

    if (checkoutStep === 1) {
        return (
            <>
                <Header />
                <main className="container">
                    <h1>Checkout</h1>
                    <div className="checkout-form">
                        <div className="form-section">
                            <h3>Shipping Information</h3>
                            <input type="text" placeholder="Full Name" />
                            <input type="email" placeholder="Email" />
                            <input type="text" placeholder="Address" />
                            <input type="text" placeholder="City" />
                            <input type="text" placeholder="Zip Code" />
                        </div>

                        <div className="form-section">
                            <h3>Payment Information</h3>
                            <input type="text" placeholder="Card Number" />
                            <input type="text" placeholder="MM/YY" />
                            <input type="text" placeholder="CVV" />
                        </div>

                        <div className="order-summary">
                            <h3>Order Summary</h3>
                            <p>Subtotal: ${total.toFixed(2)}</p>
                            <p>Shipping: $5.00</p>
                            <p className="total">Total: ${(total + 5).toFixed(2)}</p>
                        </div>

                        <div className="checkout-actions">
                            <button className="btn-secondary" onClick={() => setCheckoutStep(0)}>
                                Back to Cart
                            </button>
                            <button className="btn-primary" onClick={() => {
                                alert('Order placed successfully!');
                                clearCart();
                                setCheckoutStep(0);
                            }}>
                                Place Order
                            </button>
                        </div>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="container">
                <h1>Shopping Cart</h1>

                <div className="cart-layout">
                    <div className="cart-items">
                        {cart.map((item) => (
                            <div key={item.id} className="cart-item">
                                <div className="item-image">
                                    <img src={item.image} alt={item.name} className="cart-item-image" />
                                </div>

                                <div className="item-details">
                                    <Link href={`/products/${item.id}`} className="item-name">
                                        {item.name}
                                    </Link>
                                    <p className="item-price">${item.price.toFixed(2)}</p>
                                </div>

                                <div className="item-quantity">
                                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) =>
                                            updateQuantity(item.id, Math.max(1, parseInt(e.target.value)))
                                        }
                                    />
                                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                </div>

                                <div className="item-subtotal">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>

                                <button
                                    className="btn-remove"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    Remove
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h2>Order Summary</h2>
                        <div className="summary-row">
                            <span>Subtotal:</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping:</span>
                            <span>$5.00</span>
                        </div>
                        <div className="summary-row total-row">
                            <span>Total:</span>
                            <span>${(total + 5).toFixed(2)}</span>
                        </div>

                        <button
                            className="btn-primary"
                            onClick={() => setCheckoutStep(1)}
                        >
                            Proceed to Checkout
                        </button>

                        <Link href="/products" className="btn-secondary">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </main>
        </>
    );
}
