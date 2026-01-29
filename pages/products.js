import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Products() {
    return (
        <>
            <Header />
            <main className="container">
                <h1>Our Products</h1>
                <p className="subtitle">Browse our collection of quality electronics and accessories</p>
                <div className="products-grid">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </main>
        </>
    );
}
