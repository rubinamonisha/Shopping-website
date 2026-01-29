import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();

    return (
        <div className="product-card">
            <div className="product-image">
                <img
                    src={`https://picsum.photos/300/200?random=${product.id}`}
                    alt={product.name}
                    className="product-img"
                />
            </div>
            <div className="product-info">
                <h3>{product.name}</h3>
                <p className="category">{product.category}</p>
                <p className="price">${product.price.toFixed(2)}</p>
                <div className="product-actions">
                    <Link href={`/products/${product.id}`} className="btn-details">
                        View Details
                    </Link>
                    <button
                        className="btn-cart"
                        onClick={() => addToCart(product, 1)}
                        disabled={product.stock === 0}
                    >
                        {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                </div>
            </div>
        </div>
    );
}