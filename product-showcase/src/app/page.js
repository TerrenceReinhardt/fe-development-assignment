
"use client";

import { useState, useEffect } from "react";
import { getProducts } from "@/lib/products";
import ProductList from "@/components/ProductList";

export default function HomePage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadProducts() {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                console.error(error);
                setError(
                    "Failed to load products. Please try again later."
                );
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    return (
        <main className="container">
            <section className="hero">
                <span className="eyebrow">
                    DISCOVER OUR COLLECTION
                </span>

                <h1>Find Your Next Favorite Product</h1>

                <p>
                    Explore our collection of quality products
                    and discover something that suits your style.
                </p>
            </section>

            {loading ? (
                <p className="empty-message">
                    Loading products...
                </p>
            ) : error ? (
                <p className="empty-message">
                    {error}
                </p>
            ) : (
                <ProductList products={products} />
            )}
        </main>
    );
}
