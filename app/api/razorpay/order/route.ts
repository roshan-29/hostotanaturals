import { NextResponse } from "next/server";
import { findItem } from "@/lib/products";
import { razorpayKeys } from "@/lib/razorpay";

// Creates a Razorpay order. The amount is always worked out here on the server
// from lib/products.ts (cart lines), never trusted from the browser.
export async function POST(req: Request) {
  const keys = razorpayKeys();
  if (!keys) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  let body: { items?: { productId?: string; variantId?: string; qty?: number }[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const items = Array.isArray(body.items) ? body.items.slice(0, 20) : [];
  let amountRupees = 0;
  const summary: string[] = [];
  for (const i of items) {
    const it = findItem(String(i.productId), String(i.variantId));
    const qty = Number(i.qty);
    if (!it || !Number.isInteger(qty) || qty < 1 || qty > 99) {
      return NextResponse.json({ error: "bad_request" }, { status: 400 });
    }
    amountRupees += it.variant.price * qty;
    summary.push(`${it.product.name} ${it.variant.label} x${qty}`);
  }
  if (!summary.length) return NextResponse.json({ error: "empty_cart" }, { status: 400 });

  const amount = amountRupees * 100; // paise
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
      notes: { items: summary.join("; ").slice(0, 250) },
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
    description: summary.length === 1 ? summary[0] : `${summary.length} items`,
  });
}
