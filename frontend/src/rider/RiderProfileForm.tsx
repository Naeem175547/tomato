import { useState } from "react";
import type { Rider } from "../types.ts";
import { useCreateRiderProfile } from "./hooks/useCreateRiderProfile.ts";

interface Props {
  onCreated: (rider: Rider) => void;
}

const inputClass =
  "w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]";

const RiderProfileForm = ({ onCreated }: Props) => {
  const [phone, setPhone] = useState("");
  const [aadharNumber, setAadharNumber] = useState("");
  const [drivingLicenseNumber, setDrivingLicenseNumber] = useState("");
  const { createProfile, loading, error } = useCreateRiderProfile();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const rider = await createProfile({
      phone,
      aadharNumber,
      drivingLicenseNumber,
    });
    if (rider) {
      onCreated(rider);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-lg bg-white p-4 shadow-sm"
    >
      <h2 className="font-semibold">Create your rider profile</h2>

      <input
        type="tel"
        placeholder="10 digit phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
        className={inputClass}
      />

      <input
        type="text"
        inputMode="numeric"
        placeholder="12 digit Aadhar number"
        value={aadharNumber}
        onChange={(e) => setAadharNumber(e.target.value)}
        required
        className={inputClass}
      />

      <input
        type="text"
        placeholder="Driving licence number"
        value={drivingLicenseNumber}
        onChange={(e) => setDrivingLicenseNumber(e.target.value)}
        required
        className={inputClass}
      />

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-[#E23744] py-2 text-sm font-semibold text-white hover:bg-[#d32f3a] disabled:opacity-50"
      >
        {loading ? "Saving..." : "Save profile"}
      </button>
    </form>
  );
};

export default RiderProfileForm;
