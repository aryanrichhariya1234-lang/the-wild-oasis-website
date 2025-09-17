import { loadStripe } from "@stripe/stripe-js";
import { createBooking } from "../_lib/actions";
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
);

export async function handleCheckout({ bookingData, formData }) {
  const { data } = await createBooking(bookingData, formData);

  const stripe = await stripePromise;
  const response = await fetch("/api/checkout-sessions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: data.id }),
  });

  const session = await response.json();

  await stripe.redirectToCheckout({ sessionId: session.id });
}
