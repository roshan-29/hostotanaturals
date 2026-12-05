// Server-only Razorpay helpers. Keys come from environment variables and are
// never committed. See .env.example and docs/13-payments-razorpay.md.
import "server-only";

export function razorpayKeys() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret || keyId.includes("xxxx")) return null;
  return { keyId, keySecret };
}
