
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
      <span className="eyebrow">NAAMO CREATIONS</span>

      <h1>THANK YOU<span>.</span></h1>

      <p>
        Thank you for choosing NAAMO CREATIONS.
        We look forward to creating something special
        for you.
      </p>

      <Link href="/" className="primary-button">
        BACK TO HOMEPAGE ↗
      </Link>
    </main>
  );
}
