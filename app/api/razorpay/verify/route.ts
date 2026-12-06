import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { razorpayKeys } from "@/lib/razorpay";

// Checks Razorpay's payment signature so a payment can't be faked in the browser.
export async function POST(req: Request) {
  const keys = razorpayKeys();
  if (!keys) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  let b: { razorpay_order_id?: string; razorpay_payment_id?: string; razorpay_signature?: string };
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!b.razorpay_order_id || !b.razorpay_payment_id || !b.razorpay_signature) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const expected = createHmac("sha256", keys.keySecret).update(`${b.razorpay_order_id}|${b.razorpay_payment_id}`).digest("hex");
  const a = Buffer.from(expected);
  const c = Buffer.from(b.razorpay_signature);
  const ok = a.length === c.length && timingSafeEqual(a, c);
  // Next step: save the paid order (database / email to the shop) here.
  return NextResponse.json({ ok }, { status: ok ? 200 : 400 });
}
