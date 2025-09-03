"use server";

import { revalidatePath } from "next/cache";
import { auth, signIn, signOut } from "./auth";
import { supabase } from "./supabase";
import { getBookings } from "./data-service";

export async function signInAction() {
  await signIn("google", { redirectTo: "/account" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

export async function updateProfile(formData) {
  const session = await auth();
  if (!session.user) throw new Error("You must be logged in ");
  const nationalID = formData.get("nationalID");
  const x = formData.get("nationality");
  const [nationality, countryFlag] = x.split("%");
  const updateData = { nationality, countryFlag, nationalID };
  const { data, error } = await supabase
    .from("guests")
    .update(updateData)
    .eq("id", session.user.guestId)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }
  revalidatePath("/account/profile");
}

export async function deleteReservation(id) {
  const session = await auth();
  if (!session.user) throw new Error("You must be logged in ");
  const { error } = await supabase.from("bookings").delete().eq("id", id);
  const bookings = await getBookings(session.user.guestId);
  const ids = bookings.map((booking) => booking.id);
  if (!ids.includes(id))
    throw new Error("You are not authorized to delete this");
  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }
  revalidatePath("/account/reservations");
}

export async function updateReservation(formData) {
  const numGuests = Number(formData.get("numGuests"));
  const observations = formData.get("observations");
  const updateFields = { numGuests, observations };

  const bookingId = Number(formData.get("bookingId"));
  const session = await auth();
  if (!session.user) throw new Error("You must be logged in ");
  const bookings = await getBookings(session.user.guestId);
  const ids = bookings.map((booking) => booking.id);

  if (!ids.includes(bookingId))
    throw new Error("You are not authorized to delete this");
  const { data, error } = await supabase
    .from("bookings")
    .update(updateFields)
    .eq("id", bookingId)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Booking could not be updated");
  }
  revalidatePath("/account/edit");
}

export async function createBooking(bookingData, formData) {
  const session = await auth();
  if (!session.user) throw new Error("You must be logged in ");
  const newBookingObj = {
    ...bookingData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations"),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: "unconfirmed",
  };

  const { data, error } = await supabase
    .from("bookings")
    .insert([newBookingObj]);

  if (error) {
    console.log(error);
    throw new Error("Booking could not be created");
  }
  return data;
}
