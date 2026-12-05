import { NextResponse } from "next/server";
import { SIZES } from "@/lib/products";
import { razorpayKeys } from "@/lib/razorpay";

// Creates a Razorpay order. The amount is always worked out here on the server
// from lib/products.ts, never trusted from the browser.
export async function POST(req: Request) {
  const keys = razorpayKeys();
  if (!keys) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  let body: { size?: string; qty?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const size = SIZES.find((s) => s.id === body.size);
  const qty = Number(body.qty);
  if (!size || !Number.isInteger(qty) || qty < 1 || qty > 99) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const amount = size.price * qty * 100; // paise
  let res: Response;
  try {
    res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Basic " + Buffer.from(`${keys.keyId}:${keys.keySecret}`).toString("base64"),
    },
    body: JSON.stringify({
      amount,
      currency: "INR",
      receipt: `hn_${Date.now()}`,
      notes: { product: "Raw Mango Pickle", size: size.label, qty: String(qty) },
    }),
    });
  } catch {
    return NextResponse.json({ error: "razorpay_unreachable" }, { status: 502 });
  }
  if (!res.ok) return NextResponse.json({ error: "razorpay_error" }, { status: 502 });
  const order = (await res.json()) as { id: string; amount: number; currency: string };

  return NextResponse.json({
    keyId: keys.keyId,
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    description: `Raw Mango Pickle ${size.label} × ${qty}`,
  });
}
