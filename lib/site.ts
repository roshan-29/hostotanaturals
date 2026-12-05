// Set NEXT_PUBLIC_SITE_URL to the live domain when deploying (used for SEO URLs).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = "Hostota Naturals";
export const SITE_TITLE = "Raw Mango Pickle, hand-cut and small-batch | Hostota Naturals";
export const SITE_DESCRIPTION =
  "Hand-cut raw green mangoes, pickled the South Indian way with chilli, mustard and oil. Small-batch mango pickle from Hostota Naturals, Karnataka.";

// PLACEHOLDER contact details: replace with the real business email and phone.
export const CONTACT = {
  email: "hello@example.com",
  phone: "+91 00000 00000",
  isPlaceholder: true,
};
