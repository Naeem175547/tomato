import { useState } from "react";
import ConfirmModal from "../components/ConfirmModal.tsx";
import type { Address } from "../types.ts";
import AddAddressForm from "./AddAddressForm.tsx";
import { useDeleteAddress } from "./hooks/useDeleteAddress.ts";
import { useMyAddresses } from "./hooks/useMyAddresses.ts";

interface Props {
  selectedId: number | null;
  onSelect: (id: number | null) => void;
}

const SelectAddress = ({ selectedId, onSelect }: Props) => {
  const { addresses, loading, error } = useMyAddresses();
  const [adding, setAdding] = useState(false);

  const {
    deleteAddress,
    loading: deleting,
    error: deleteError,
  } = useDeleteAddress();
  const [addressToDelete, setAddressToDelete] = useState<Address | null>(null);

  const handleAdded = (id: number) => {
    setAdding(false);
    onSelect(id);
  };

  const confirmDelete = async () => {
    if (!addressToDelete) return;
    await deleteAddress(addressToDelete.id).catch(() => null);
    if (selectedId === addressToDelete.id) {
      onSelect(null);
    }
    setAddressToDelete(null);
  };

  return (
    <div className="space-y-3 rounded-lg bg-white p-4 shadow-sm">
      <h2 className="font-semibold">Delivery address</h2>
      {loading && <p className="text-sm text-gray-500">Loading addresses...</p>}
      {error && <p className="text-sm text-red-500">{error.message}</p>}
      {deleteError && (
        <p className="text-sm text-red-500">{deleteError.message}</p>
      )}
      {!loading && !error && addresses.length === 0 && (
        <p className="text-sm text-gray-500">No saved address yet</p>
      )}
      <ul className="space-y-2">
        {addresses.map((address) => (
          <li
            key={address.id}
            className={`flex items-start gap-2 rounded-lg border p-3 ${
              selectedId === address.id
                ? "border-[#E23744] bg-red-50"
                : "border-gray-200"
            }`}
          >
            <label className="flex flex-1 cursor-pointer gap-3">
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
            <button
              type="button"
              onClick={() => setAddressToDelete(address)}
              className="text-xs font-semibold text-gray-500 hover:text-red-500"
            >
              Delete
            </button>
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

      <ConfirmModal
        open={addressToDelete !== null}
        title="Delete address"
        message={`Delete "${addressToDelete?.formattedAddress}"?`}
        confirmText="Delete"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setAddressToDelete(null)}
      />
    </div>
  );
};
export default SelectAddress;
