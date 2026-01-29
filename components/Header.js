import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function Header() {
    const { cart } = useCart();
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="header">
            <div className="header-container">
                <Link href="/" className="logo">
                    🛍️ CartNotch
                </Link>
                <nav className="nav">
                    <Link href="/products">Products</Link>
                    <Link href="/cart" className="cart-link">
                        🛒 Cart ({itemCount})
                    </Link>
                </nav>
            </div>
        </header>
    );
}
