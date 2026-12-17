import { NextResponse } from "next/server";
import Stripe from "stripe";
import { computeQuote, priceByCartName, PROTECTION_RATE, quoteText, sanitizeQuote } from "@/lib/quote";

interface CartItem {
  name: string;
  price: number; // ignored: the server looks the price up by name
  quantity: number;
}

type LineItem = Stripe.Checkout.SessionCreateParams.LineItem;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-06-24.dahlia",
});

const line = (name: string, dollars: number, quantity: number): LineItem => ({
  price_data: {
    currency: "usd",
    product_data: { name },
    unit_amount: Math.round(dollars * 100),
  },
  quantity,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    let line_items: LineItem[] = [];
    let metadata: Record<string, string> = {};

    if (body?.quote) {
      // Price calculator: { quote: QuoteInput }. Every price comes from lib/quote.ts.
      const quote = computeQuote(sanitizeQuote(body.quote));
      line_items = quote.lines.map((l) =>
        line(l.note ? `${l.name} (${l.note})` : l.name, l.unitPrice, l.quantity),
      );
      metadata = { source: "price calculator", quote: quoteText(quote).slice(0, 490) };
    } else {
      // Old cart (/cart): { items: [{ name, quantity }], protection }. Prices looked up by name.
      const items = (body?.items ?? []) as CartItem[];
      let itemsTotal = 0;
      for (const item of items) {
        const price = priceByCartName(item.name);
        const qty = Math.min(20, Math.max(1, Math.floor(Number(item.quantity) || 1)));
        if (price === undefined) continue;
        itemsTotal += price * qty;
        line_items.push(line(`${item.name} Steam Cleaning`, price, qty));
      }
      const protectionCost = body?.protection === true ? Math.round(itemsTotal * PROTECTION_RATE) : 0;
      if (protectionCost > 0) line_items.push(line("Fabric protection (Scotchgard)", protectionCost, 1));
      metadata = { source: "cart" };
    }

    if (line_items.length === 0) {
      return NextResponse.json({ error: "Nothing to pay for" }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      phone_number_collection: { enabled: true },
      metadata,
      success_url: `${process.env.NEXT_PUBLIC_COMPANY_WEBSITE}/thank-you`,
      cancel_url: `${process.env.NEXT_PUBLIC_COMPANY_WEBSITE}/${body?.quote ? "#price-calculator" : "cart"}`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe Error:", error);
    return NextResponse.json({ error: "Checkout failed" }, { status: 500 });
  }
}
