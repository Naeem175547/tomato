import { useEffect, useState } from "react";
import { useCurrentLocation } from "../hooks/useCurrentLocation.ts";
import { findAddress } from "../utils/findAddress.ts";
import { useAddAddress } from "./hooks/useAddAddress.ts";

interface Props {
  onAdded: (id: number) => void;
  onCancel: () => void;
}

const AddAddressForm = ({ onAdded, onCancel }: Props) => {
  const { addAddress, loading, error } = useAddAddress();
  const [mobile, setMobile] = useState("");
  const [formattedAddress, setFormattedAddress] = useState("");
  const { latitude, longitude, locationError, locating, locate } =
    useCurrentLocation(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (latitude === null || longitude === null) return;
    findAddress(latitude, longitude).then(setFormattedAddress);
  }, [latitude, longitude]);

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    setFormError("");

    if (latitude === null || longitude === null) {
      setFormError("Please use your current location first");
      return;
    }

    const id = await addAddress({
      mobile,
      formattedAddress,
      latitude,
      longitude,
    }).catch(() => null);

    if (id) {
      onAdded(id);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-lg border border-gray-200 p-3"
    >
      <button
        type="button"
        onClick={locate}
        disabled={locating}
        className="w-full rounded-lg border border-[#E23744] py-2 text-sm font-semibold text-[#E23744] hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {locating ? "Finding location..." : "Use my current location"}
      </button>

      <textarea
        placeholder="House no, street, area"
        value={formattedAddress}
        onChange={(e) => setFormattedAddress(e.target.value)}
        required
        className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
      />

      <input
        type="tel"
        placeholder="10 digit mobile"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        required
        className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
      />

      {locationError && (
        <p className="text-sm text-red-500">{locationError}</p>
      )}

      {formError && <p className="text-sm text-red-500">{formError}</p>}

      {error && <p className="text-sm text-red-500">{error.message}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 rounded-lg bg-[#E23744] py-2 text-sm font-semibold text-white hover:bg-[#d32f3a] disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save address"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-lg border border-gray-300 py-2 text-sm font-semibold hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AddAddressForm;
