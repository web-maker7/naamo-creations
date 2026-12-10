
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <main className="error-page">
      <span className="eyebrow">
        NAAMO CREATIONS
      </span>

      <h1>THANK YOU<span>!</span></h1>

      <p>
        Your submission has been received.
        We'll get back to you soon.
      </p>

      <Link href="/" className="primary-button">
        BACK TO HOMEPAGE ↗
      </Link>
    </main>
  );
}
