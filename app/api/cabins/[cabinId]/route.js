import { getBookedDatesByCabinId, getCabin } from "@/app/_lib/data-service";

export async function GET(request, { params }) {
  const { cabinId } = params;
  try {
    const [cabin, bookings] = await Promise.all([
      getCabin(cabinId),
      getBookedDatesByCabinId(cabinId),
    ]);
  } catch (err) {
    return Response.json({ message: err.message });
  }
  return Response.json({ cabin, bookings });
}

// export async function POST() {}
