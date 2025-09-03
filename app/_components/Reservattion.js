import { getBookedDatesByCabinId, getSettings } from "../_lib/data-service";
import DateSelector from "./DateSelector";
import ReservationForm from "./ReservationForm";

async function Reservattion({ cabin }) {
  const [booking, settings] = await Promise.all([
    getBookedDatesByCabinId(cabin.id),
    getSettings(),
  ]);
  return (
    <div className="flex flex-row w-full gap-5">
      <DateSelector cabin={cabin} settings={settings} booking={booking} />
      <ReservationForm cabin={cabin} />
    </div>
  );
}

export default Reservattion;
