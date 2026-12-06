// Set NEXT_PUBLIC_SITE_URL to the live domain when deploying (used for SEO URLs).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
export const SITE_NAME = "Hostota Naturals";
export const SITE_TITLE = "Homemade Mango Pickle & Spice Powders from Sirsi | Hostota Naturals";
export const SITE_DESCRIPTION =
  "Authentic Malnad pickles and spice powders, homemade in small batches in Heggarni, Sirsi, Karnataka. Midigayi tender mango pickle, cut mango pickle and Signature Pulav Powder.";

// PLACEHOLDER contact details: replace with the real business email and phone.
export const CONTACT = {
  email: "hello@example.com",
  phone: "+91 00000 00000",
  isPlaceholder: true,
};
