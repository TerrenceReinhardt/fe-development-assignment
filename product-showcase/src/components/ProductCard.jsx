import Link from "next/link";

export default function ProductCard({ product }) {
    return (
        <article className="product-card">
            <div className="product-image">
                <img
                    src={product.image}
                    alt={product.title}
                />
            </div>

            <div className="product-content">
                <span className="category">
                    {product.category}
                </span>

                <h3>{product.title}</h3>

                <p className="price">
                    ${product.price.toFixed(2)}
                </p>

                <Link
                    href={`/products/${product.id}`}
                    className="button"
                >
                    View Details
                </Link>
            </div>
        </article>
    );
}