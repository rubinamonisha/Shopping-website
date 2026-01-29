import Link from 'next/link'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function Home() {
    const featured = products.slice(0, 3)

    return (
        <>
            <Header />
            <main>
                <section className="hero">
                    <div className="hero-content">
                        <h1>Welcome to CartNotch</h1>
                        <p>Your one-stop shop for quality electronics and accessories</p>
                        <Link href="/products" className="btn-primary hero-btn">
                            Shop Now
                        </Link>
                    </div>
                </section>

                <div className="container">
                    <h2>Featured Products</h2>
                    <div className="products-grid">
                        {featured.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <section className="features">
                        <div className="feature">
                            <span className="feature-icon">🚚</span>
                            <h3>Free Shipping</h3>
                            <p>On orders over $50</p>
                        </div>
                        <div className="feature">
                            <span className="feature-icon">💳</span>
                            <h3>Secure Payment</h3>
                            <p>100% secure transactions</p>
                        </div>
                        <div className="feature">
                            <span className="feature-icon">✓</span>
                            <h3>Quality Guaranteed</h3>
                            <p>30-day money-back guarantee</p>
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
}
