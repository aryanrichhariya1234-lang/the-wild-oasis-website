import DateSelector from "@/app/_components/DateSelector";
import ReservationCard from "@/app/_components/ReservationCard";
import ReservationForm from "@/app/_components/ReservationForm";
import SelectCountry from "@/app/_components/SelectCountry";
import UpdateForm from "@/app/_components/UpdateForm";

export const metadata = {
  title: "Profile",
};

export default function Page() {
  const nationality = "portugal";
  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-4">
        Update your guest profile
      </h2>

      <p className="text-lg mb-8 text-primary-200">
        Providing the following information will make your check-in process
        faster and smoother. See you soon!
      </p>
      <UpdateForm>
        <SelectCountry
          name="nationality"
          id="nationality"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          defaultCountry={nationality}
        />
      </UpdateForm>
    </div>
  );
}
