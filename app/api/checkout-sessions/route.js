import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(request) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: "INR",
          product_data: {
            name: `Cabin `,
          },
          unit_amount: 100000,
        },
        quantity: 1,
      },
    ],

    mode: "payment",
    success_url: `${process.env.NEXTAUTH_URL}/cabins`,
    cancel_url: `${process.env.NEXTAUTH_URL}/cabins`,
  });
  return NextResponse.json({ id: session.id });
}
