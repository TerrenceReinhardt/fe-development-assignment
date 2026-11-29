"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductList({ products }) {
    const [search, setSearch] = useState("");

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(
            search.toLowerCase()
        )
    );

    return (
        <section>
            <div className="section-header">
                <h2>Our Products</h2>

                <input
                    type="search"
                    placeholder="Search products..."
                    aria-label="Search products"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                    className="search-input"
                />
            </div>

            <p className="result-count">
                Showing {filteredProducts.length} of{" "}
                {products.length} products
            </p>

            <div className="product-grid">
                {filteredProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <p className="empty-message">
                    No matching products found.
                </p>
            )}
        </section>
    );
}