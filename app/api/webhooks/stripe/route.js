import { deleteReservation } from "@/app/_lib/actions";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request) {
  const sig = headers();
  const key = sig.get("stripe-signature");
  const body = await request.text();
  let event;
  event = stripe.webhooks.constructEvent(body, key, endpointSecret);
  switch (event.type) {
    case "checkout.session.completed":
      console.log("New booking created");
      break;
    case "payment_intent.payment_failed":
      const sessionId = body.id;
      deleteReservation(sessionId);

      break;
    //   await createBooking(bookingData, formData);
  }
  return new NextResponse(JSON.stringify({ received: true }), {
    status: 200,
  });
}
