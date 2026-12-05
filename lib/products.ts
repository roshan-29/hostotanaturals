// Product catalogue. Prices are PLACEHOLDERS (INR) until Hostota confirms them.
// The server uses this same file to price every Razorpay order.

export type Variant = { id: string; label: string; price: number };
export type Product = {
  id: string;
  name: string;
  kannada?: string;
  short: string;
  description: string;
  art: "midigayi" | "cutmango" | "pulav";
  spice: 1 | 2 | 3 | 4 | 5;
  variants: Variant[];
  defaultVariant: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "midigayi",
    name: "Midigayi Pickle",
    kannada: "ಮಿಡಿಗಾಯಿ",
    short: "Tender whole mango pickle",
    description:
      "Wild baby Midi mangoes from the Western Ghats of Sirsi, cured whole in fiery, aromatic Malnad spices.",
    art: "midigayi",
    spice: 5,
    variants: [
      { id: "250g", label: "250 g", price: 349 },
      { id: "500g", label: "500 g", price: 649 },
      { id: "1kg", label: "1 kg", price: 1199 },
    ],
    defaultVariant: "250g",
  },
  {
    id: "cut-mango",
    name: "Traditional Cut Mango Pickle",
    short: "Hand-cut raw mango chunks",
    description: "Classic hand-cut raw mango chunks steeped in cold-pressed oil and slow-roasted spices.",
    art: "cutmango",
    spice: 3,
    variants: [
      { id: "250g", label: "250 g", price: 249 },
      { id: "500g", label: "500 g", price: 449 },
      { id: "1kg", label: "1 kg", price: 849 },
    ],
    defaultVariant: "250g",
  },
  {
    id: "pulav-powder",
    name: "Signature Pulav Powder",
    short: "Freshly ground spice mix",
    description:
      "Cinnamon, cloves, cardamom, Marathi moggu and star anise, freshly ground for instant, restaurant-style vegetable pulav.",
    art: "pulav",
    spice: 2,
    variants: [
      { id: "100g", label: "100 g", price: 129 },
      { id: "250g", label: "250 g", price: 279 },
    ],
    defaultVariant: "100g",
  },
];

export function findItem(productId: string, variantId: string) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const variant = product?.variants.find((v) => v.id === variantId);
  return product && variant ? { product, variant } : null;
}

export const SPICE_LABELS = ["", "Mild", "Gentle", "Medium", "Hot", "Fiery"];
