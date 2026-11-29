import { getProducts } from "@/lib/products";
import ProductList from "@/components/ProductList";

export const dynamic = "force-dynamic";

export default async function HomePage() {
    const products = await getProducts();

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

            <ProductList products={products} />
        </main>
    );
}