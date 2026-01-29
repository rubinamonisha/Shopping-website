import { useRouter } from 'next/router';
import Link from 'next/link';
import Header from '../../components/Header';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useState } from 'react';

export default function ProductDetail() {
    const router = useRouter();
    const { id } = router.query;
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    const product = products.find((p) => p.id === parseInt(id));

    if (!product) {
        return (
            <>
                <Header />
                <main className="container">
                    <p>Product not found</p>
                    <Link href="/products">← Back to Products</Link>
                </main>
            </>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, quantity);
        alert(`${product.name} added to cart!`);
        setQuantity(1);
    };

    return (
        <>
            <Header />
            <main className="container">
                <Link href="/products" className="back-link">← Back to Products</Link>

                <div className="product-detail">
                    <div className="product-image-large">
                        <img
                            src={`https://picsum.photos/500/400?random=${product.id}`}
                            alt={product.name}
                            className="product-img-large"
                        />
                    </div>

                    <div className="product-details-info">
                        <h1>{product.name}</h1>
                        <p className="category-badge">{product.category}</p>
                        <p className="product-description">{product.description}</p>

                        <div className="price-section">
                            <span className="price-label">Price:</span>
                            <span className="price-value">${product.price.toFixed(2)}</span>
                        </div>

                        <div className="stock-info">
                            {product.stock > 0 ? (
                                <p className="in-stock">✓ In Stock ({product.stock} available)</p>
                            ) : (
                                <p className="out-of-stock">Out of Stock</p>
                            )}
                        </div>

                        {product.stock > 0 && (
                            <div className="purchase-section">
                                <div className="quantity-selector">
                                    <label>Quantity:</label>
                                    <input
                                        type="number"
                                        min="1"
                                        max={product.stock}
                                        value={quantity}
                                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
                                    />
                                </div>
                                <button className="btn-large" onClick={handleAddToCart}>
                                    Add to Cart
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </>
    );
}
