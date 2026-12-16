import { useState } from "react";
import AddAddressForm from "./AddAddressForm.tsx";
import { useMyAddresses } from "./hooks/useMyAddresses.ts";

interface Props {
  selectedId: number | null;
  onSelect: (id: number) => void;
}

const SelectAddress = ({ selectedId, onSelect }: Props) => {
  const { addresses, loading, error } = useMyAddresses();
  const [adding, setAdding] = useState(false);

  const handleAdded = (id: number) => {
    setAdding(false);
    onSelect(id);
  };

  return (
    <div className="space-y-3 rounded-lg bg-white p-4 shadow-sm">
      <h2 className="font-semibold">Delivery address</h2>
      {loading && <p className="text-sm text-gray-500">Loading addresses...</p>}
      {error && <p className="text-sm text-red-500">{error.message}</p>}
      {!loading && !error && addresses.length === 0 && (
        <p className="text-sm text-gray-500">No saved address yet</p>
      )}
      <ul className="space-y-2">
        {addresses.map((address) => (
          <li key={address.id}>
            <label
              className={`flex cursor-pointer gap-3 rounded-lg border p-3 ${
                selectedId === address.id
                  ? "border-[#E23744] bg-red-50"
                  : "border-gray-200"
              }`}
            >
              <input
                type="radio"
                name="address"
                checked={selectedId === address.id}
                onChange={() => onSelect(address.id)}
                className="mt-1 accent-[#E23744]"
              />
              <div className="space-y-1">
                <p className="text-sm">{address.formattedAddress}</p>
                <p className="text-xs text-gray-500">{address.mobile}</p>
              </div>
            </label>
          </li>
        ))}
      </ul>

      {adding ? (
        <AddAddressForm
          onAdded={handleAdded}
          onCancel={() => setAdding(false)}
        />
      ) : (
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="text-sm font-semibold text-[#E23744] hover:underline"
        >
          + Add new address
        </button>
      )}
    </div>
  );
};
export default SelectAddress;
