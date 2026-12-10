
import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "NAAMO CREATIONS | Customized Gifts & Merchandise",
    template: "%s | NAAMO CREATIONS",
  },

  description:
    "Discover customized T-shirts, mugs, bottles, hoodies, gifts and personalized merchandise at NAAMO CREATIONS.",

  openGraph: {
    type: "website",
    siteName: "NAAMO CREATIONS",
    title: "NAAMO CREATIONS — Your Ideas, Our Creations",
    description:
      "Discover creative merchandise and personalized gifts.",
    images: [
      {
        url: "/images/naamo-share.jpg",
        width: 1200,
        height: 630,
        alt: "NAAMO CREATIONS customized merchandise",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NAAMO CREATIONS",
    description: "Your Ideas, Our Creations.",
    images: ["/images/naamo-share.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
