import Link from "next/link";

export default function ContactPage() {
    return (
        <main className="container">
            <section className="contact-card">
                <span className="eyebrow">GET IN TOUCH</span>

                <h1>Contact Us</h1>

                <p>
                    Have questions about our products?
                    We would love to hear from you.
                </p>

                <div className="contact-information">
                    <h3>Email</h3>
                    <p>support@example.com</p>

                    <h3>Business Hours</h3>
                    <p>Monday - Friday, 09.00 - 17.00</p>
                </div>

                <Link href="/" className="button">
                    Back to Home
                </Link>
            </section>
        </main>
    );
}