import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
    title: "ShopSpace - Product Showcase",
    description: "Discover and explore our product collection."
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <Navbar />

                <div className="page-content">
                    {children}
                </div>

                <Footer />
            </body>
        </html>
    );
}