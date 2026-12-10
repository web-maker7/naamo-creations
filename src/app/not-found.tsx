
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="error-page">
      <span className="eyebrow">404 / LOST IN CREATION</span>

      <h1>NOT FOUND<span>.</span></h1>

      <p>
        Looks like this page doesn't exist.
        Let's get you back to something creative.
      </p>

      <Link href="/" className="primary-button">
        BACK TO HOMEPAGE ↗
      </Link>
    </main>
  );
}
