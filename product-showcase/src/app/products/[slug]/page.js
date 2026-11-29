import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/products";
import FavoriteButton from "@/components/FavoriteButton";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({ params }) {
    const { slug } = await params;

    const product = await getProductById(slug);

    if (!product || !product.id) {
        notFound();
    }

    return (
        <main className="container">
            <Link href="/" className="back-link">
                ← Back to Products
            </Link>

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
        </main>
    );
}