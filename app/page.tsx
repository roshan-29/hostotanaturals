import Nav from "@/components/Nav";
import Intro from "@/components/Intro";
import Process from "@/components/Process";
import Product from "@/components/Product";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { SIZES } from "@/lib/products";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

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
    {
      "@type": "Product",
      name: "Raw Mango Pickle",
      description: SITE_DESCRIPTION,
      brand: { "@id": `${SITE_URL}/#org` },
      category: "Pickles",
      offers: SIZES.map((s) => ({
        "@type": "Offer",
        name: s.label,
        price: s.price,
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/#shop`,
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SmoothScroll />
      <Nav />
      <main>
        <Intro />
        <Process />
        <Product />
      </main>
      <Footer />
    </>
  );
}
