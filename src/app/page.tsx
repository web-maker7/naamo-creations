
"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(
  () => import("./components/HeroScene"),
  {
    ssr: false,
    loading: () => (
      <div className="scene-loading">
        INITIALIZING 3D EXPERIENCE...
      </div>
    ),
  }
);

const WHATSAPP =
  "https://wa.me/918988061575?text=Hello%20NAAMO%20CREATIONS!%20I%20want%20to%20enquire%20about%20your%20products.";

const INSTAGRAM =
  "https://www.instagram.com/";

const products = [
  {
    name: "Custom T-Shirts",
    category: "APPAREL",
    image: "/images/tshirts.jpg",
    style: "product-one",
  },
  {
    name: "Personalized Mugs",
    category: "GIFTING",
    image: "/images/mugs.jpg",
    style: "product-two",
  },
  {
    name: "Custom Bottles",
    category: "DRINKWARE",
    image: "/images/bottles.jpg",
    style: "product-three",
  },
  {
    name: "Custom Hoodies",
    category: "STREETWEAR",
    image: "/images/hoodies.jpg",
    style: "product-four",
  },
  {
    name: "Keychains",
    category: "ACCESSORIES",
    image: "/images/keychains.jpg",
    style: "product-five",
  },
  {
    name: "Mouse Pads",
    category: "DESK ESSENTIALS",
    image: "/images/mousepads.jpg",
    style: "product-six",
  },
  {
    name: "Sweatshirts",
    category: "APPAREL",
    image: "/images/sweatshirts.jpg",
    style: "product-seven",
  },
  {
    name: "Fridge Magnets",
    category: "HOME DECOR",
    image: "/images/magnets.jpg",
    style: "product-eight",
  },
];

const faqs = [
  {
    question: "What products do you offer?",
    answer:
      "We offer customized T-shirts, mugs, bottles, hoodies, sweatshirts, keychains, mouse pads, fridge magnets, phone covers and other personalized products.",
  },
  {
    question: "Can I order my own design?",
    answer:
      "Yes. Send your reference image, artwork or product idea directly through WhatsApp or Instagram. Our team will discuss the customization with you.",
  },
  {
    question: "Can I purchase an existing design?",
    answer:
      "Yes. Our ready-made designs will be available to browse and purchase through the website once the online store is launched.",
  },
  {
    question: "How can I contact NAAMO CREATIONS?",
    answer:
      "You can contact us by WhatsApp or email at naamo5168@gmail.com.",
  },
];

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="/" className="logo">
          <img
            src="/images/naamo-logo.png"
            alt="NAAMO CREATIONS logo"
          />
        </a>

        <div className="nav-links">
          <a href="#collections">Collections</a>
          <a href="#custom">Custom Design</a>
          <a href="#about">About</a>
          <a href="#faq">FAQ</a>
        </div>

        <a href="#collections" className="nav-button">
          EXPLORE STORE ↗
        </a>
      </nav>

      {/* HERO */}

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="live-dot" />
            YOUR IDEAS. OUR CREATIONS.
          </div>

          <h1>
            CREATE.
            <br />
            CUSTOMIZE.
            <br />
            <span>STAND OUT.</span>
          </h1>

          <p>
            Personalized gifts, creative merchandise and
            statement pieces made to express your
            imagination.
          </p>

          <div className="hero-actions">
            <a href="#collections" className="primary-button">
              EXPLORE COLLECTIONS ↗
            </a>

            <a href="#custom" className="secondary-button">
              CREATE YOUR OWN
            </a>
          </div>

          <div className="hero-bottom">
            <span>01 — READY-MADE DESIGNS</span>
            <span>02 — CUSTOM CREATIONS</span>
          </div>
        </div>

        <div className="hero-art">
          <HeroScene />

          <div className="art-label">
            <span>CREATIVITY WITHOUT LIMITS</span>
            <strong>NAAMO ORIGINALS.</strong>
          </div>

          <div className="art-number">001 / NC</div>
        </div>
      </section>

      {/* MARQUEE */}

      <div className="marquee">
        <div className="marquee-track">
          <span>
            CREATE YOUR WORLD ✳ CUSTOMIZE YOUR STYLE ✳
            MAKE IT PERSONAL ✳ STAND OUT ✳
            CREATE YOUR WORLD ✳ CUSTOMIZE YOUR STYLE ✳
            MAKE IT PERSONAL ✳ STAND OUT ✳
          </span>
        </div>
      </div>

      {/* PRODUCTS */}

      <section className="collections" id="collections">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              THE NAAMO COLLECTION
            </span>

            <h2>
              Made for <span>your world.</span>
            </h2>
          </div>

          <p>
            Discover our product categories and explore
            designs created to make everyday moments
            more personal.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article
              className="product-card"
              key={product.name}
            >
              <div className={`product-art ${product.style}`}>
                <img
                  src={product.image}
                  alt={`${product.name} customized product collection`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <span className="product-category">
                  {product.category}
                </span>

                <span className="product-plus">↗</span>
              </div>

              <div className="product-info">
                <div>
                  <h3>{product.name}</h3>
                  <p>Explore collection</p>
                </div>

                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about ${product.name}`}
                >
                  ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CUSTOM STUDIO */}

      <section className="custom-section" id="custom">
        <span className="eyebrow">
          YOUR IDEA DESERVES TO EXIST
        </span>

        <h2>
          DREAM IT.
          <br />
          <span>WE CREATE IT.</span>
        </h2>

        <p>
          Have your own artwork, design or product
          inspiration? Send it directly to us on
          WhatsApp or Instagram. Let's make it real.
        </p>

        <div className="custom-actions">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-button"
          >
            SEND DESIGN ON WHATSAPP ↗
          </a>

          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
          >
            CONTACT ON INSTAGRAM ↗
          </a>
        </div>

        <small>
          Share your reference images, artwork and ideas
          directly with us.
        </small>
      </section>

      {/* ABOUT */}

      <section className="about-section" id="about">
        <span className="eyebrow">
          THIS IS NAAMO CREATIONS
        </span>

        <h2>
          Your ideas.
          <br />
          <span>Our creations.</span>
        </h2>

        <p>
          We believe creativity should have no limits.
          Choose from our existing designs or share your
          own ideas to create something personal.
        </p>
      </section>

{/* CUSTOMER REVIEWS */}

<section className="reviews-section" id="reviews">
  <span className="eyebrow">
    REAL PEOPLE. REAL CREATIONS.
  </span>

  <h2>
    Made with <span>love.</span>
  </h2>

  <div className="review-placeholder">
    <span>YOUR CUSTOMER STORY GOES HERE</span>
    <p>
      Genuine customer feedback will appear here
      after we receive permission to publish it.
    </p>
  </div>
</section>

      {/* FAQ */}

      <section className="faq-section" id="faq">
        <span className="eyebrow">
          GOT QUESTIONS?
        </span>

        <h2>
          Frequently <span>asked.</span>
        </h2>

        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div>
          <a href="/" className="logo footer-logo">
            NAAMO<span>.</span>
            <small>CREATIONS STUDIO</small>
          </a>

          <p className="footer-tagline">
            YOUR IDEAS, OUR CREATIONS.
          </p>
        </div>

        <div className="footer-links">
          <a href="#collections">Shop</a>
          <a href="#custom">Custom Orders</a>
          <a href="#about">About</a>
          <a href="#faq">FAQ</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="mailto:naamo5168@gmail.com">
            Email Us
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 NAAMO CREATIONS. ALL RIGHTS RESERVED.
          </span>

          <span>DESIGNED WITH CREATIVITY ✳</span>
        </div>
      </footer>

      {/* WHATSAPP */}

      <a
        className="floating-whatsapp"
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact NAAMO CREATIONS on WhatsApp"
      >
        WA ↗
      </a>
    </main>
  );
}
