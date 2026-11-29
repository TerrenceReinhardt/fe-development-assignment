
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getProductById } from "@/lib/products";
import FavoriteButton from "@/components/FavoriteButton";

export default function ProductDetailPage() {
    const { slug } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadProduct() {
            setLoading(true);
            setError("");
            setProduct(null);

            try {
                const data = await getProductById(slug);

                if (!data || !data.id) {
                    setError("Product not found.");
                } else {
                    setProduct(data);
                }
            } catch (error) {
                console.error(error);
                setError(
                    "Failed to load product. Please try again later."
                );
            } finally {
                setLoading(false);
            }
        }

        if (slug) {
            loadProduct();
        }
    }, [slug]);

    return (
        <main className="container">
            <Link href="/" className="back-link">
                ← Back to Products
            </Link>

            {loading ? (
                <p className="empty-message">
                    Loading product details...
                </p>
            ) : error ? (
                <p className="empty-message">
                    {error}
                </p>
            ) : product && (
                <section className="product-detail">
                    <div className="detail-image">
                        <img
                            src={product.image}
                            alt={product.title}
                        />
                    </div>

                    <div className="detail-content">
                        <span className="category">
                            {product.category}
                        </span>

                        <h1>{product.title}</h1>

                        <p className="rating">
                            ★ {product.rating.rate} / 5
                            ({product.rating.count} reviews)
                        </p>

                        <p className="detail-price">
                            ${product.price.toFixed(2)}
                        </p>

                        <hr />

                        <h2>Product Description</h2>

                        <p className="description">
                            {product.description}
                        </p>

                        <FavoriteButton
                            key={product.id}
                            productId={product.id}
                        />
                    </div>
                </section>
            )}
        </main>
    );
}
