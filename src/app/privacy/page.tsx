
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the privacy policy of NAAMO CREATIONS.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <span className="eyebrow">NAAMO CREATIONS</span>

      <h1>Privacy Policy</h1>

      <p>
        Last updated: December 2026
      </p>

      <h2>1. Introduction</h2>
      <p>
        NAAMO CREATIONS respects your privacy.
        This page explains how information may be
        handled when you browse our website or
        contact our business.
      </p>

      <h2>2. Information We May Receive</h2>
      <p>
        When you contact us through WhatsApp,
        Instagram or email, you may voluntarily
        share your name, contact information,
        product preferences, artwork and design
        references.
      </p>

      <h2>3. How We Use Information</h2>
      <p>
        Information shared with us may be used to
        respond to enquiries, discuss customization,
        process orders and provide customer support.
      </p>

      <h2>4. Third-Party Services</h2>
      <p>
        WhatsApp, Instagram and email providers
        operate under their own privacy policies.
        Their handling of your information is
        governed by their respective terms.
      </p>

      <h2>5. Analytics and Cookies</h2>
      <p>
        This section must be updated after the
        website's analytics and cookie services
        have been selected and configured.
      </p>

      <h2>6. Contact</h2>
      <p>
        NAAMO CREATIONS
        <br />
        Email: naamo5168@gmail.com
        <br />
        WhatsApp: +91 8988061575
      </p>

      <p className="privacy-warning">
        IMPORTANT: This is a draft template, not a
        verified legal policy. Review it against the
        actual data collection, analytics, payment
        providers, cookies and applicable Indian
        privacy requirements before publication.
      </p>

      <a href="/" className="primary-button">
        BACK TO HOME ↗
      </a>
    </main>
  );
}
