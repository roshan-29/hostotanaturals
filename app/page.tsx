import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Shop from "@/components/Shop";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SmoothScroll from "@/components/SmoothScroll";
import Defs from "@/components/art/Defs";
import { CartProvider } from "@/lib/cart";
import { PRODUCTS } from "@/lib/products";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/brand/hostota-logo.png`,
      address: [
        {
          "@type": "PostalAddress",
          streetAddress: "38/ Hostota, Siddhapura",
          addressLocality: "Heggarni",
          postalCode: "581331",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        { "@type": "PostalAddress", addressLocality: "Pattanagere, Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
      ],
    },
    ...PRODUCTS.map((p) => ({
      "@type": "Product",
      name: p.name,
      description: p.description,
      brand: { "@id": `${SITE_URL}/#org` },
      category: p.art === "pulav" ? "Spice mixes" : "Pickles",
      offers: p.variants.map((v) => ({
        "@type": "Offer",
        name: v.label,
        price: v.price,
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/#shop`,
      })),
    })),
  ],
};

export default function Home() {
  return (
    <CartProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Defs />
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Process />
        <Shop />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
