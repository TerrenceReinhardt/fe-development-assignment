import Link from "next/link";

export default function Navbar() {
    return (
        <header className="navbar">
            <div className="nav-container">
                <Link href="/" className="brand">
                    ShopSpace
                </Link>

                <nav>
                    <Link href="/">Home</Link>
                    <Link href="/contact">Contact</Link>
                </nav>
            </div>
        </header>
    );
}