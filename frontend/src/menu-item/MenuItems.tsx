import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ConfirmModal from "../components/ConfirmModal.tsx";
import { useUploadImage } from "../hooks/useUploadImage.ts";
import { errorMessage } from "../utils/errorMessage.ts";
import { useCreateMenuItem } from "./hooks/useCreateMenuItem.ts";
import { useDeleteMenuItem } from "./hooks/useDeleteMenuItem.ts";
import { useSetMenuItemAvailable } from "./hooks/useSetMenuItemAvailable.ts";
import { useMenuItems } from "./hooks/useMenuItems.ts";

const MenuItems = () => {
  const { restaurantId } = useParams();
  const { menuItems, loading, error } = useMenuItems(Number(restaurantId));
  const {
    createMenuItem,
    loading: adding,
    error: addError,
  } = useCreateMenuItem();

  const { setMenuItemAvailable, error: availableError } =
    useSetMenuItemAvailable();
  const [busyId, setBusyId] = useState<number | null>(null);
  const { deleteMenuItem, error: deleteError } = useDeleteMenuItem();

  const [itemToDelete, setItemToDelete] = useState<{
    id: number;
    name: string;
  } | null>(null);

  const confirmDelete = async () => {
    if (!itemToDelete) return;
    setBusyId(itemToDelete.id);
    try {
      await deleteMenuItem(itemToDelete.id);
      setItemToDelete(null);
    } catch {
      setItemToDelete(null);
    } finally {
      setBusyId(null);
    }
  };

  const toggleAvailable = async (id: number, isAvailable: boolean) => {
    setBusyId(id);
    try {
      await setMenuItemAvailable(id, !isAvailable);
    } catch {
      return;
    } finally {
      setBusyId(null);
    }
  };

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const { uploadImage, uploading } = useUploadImage();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [uploadError, setUploadError] = useState("");

  const chooseImage = (file: File | null) => {
    setImageFile(file);
    setImagePreview(file ? URL.createObjectURL(file) : "");
  };

  const handleAdd = async (e: any) => {
    e.preventDefault();
    setUploadError("");

    let image: string | undefined;
    if (imageFile) {
      try {
        image = await uploadImage(imageFile);
      } catch (err) {
        setUploadError(errorMessage(err, "Image upload failed"));
        return;
      }
    }

    try {
      await createMenuItem({
        restaurantId: Number(restaurantId),
        name,
        description: description || undefined,
        price: Number(price),
        image,
      });
      setName("");
      setDescription("");
      setPrice("");
      chooseImage(null);
    } catch {
      return;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-2xl font-bold">Menu</h1>

        <Link
          to="/my-restaurants"
          className="text-sm text-[#E23744] hover:underline"
        >
          Back to My Restaurants
        </Link>

        <form
          onSubmit={handleAdd}
          className="space-y-3 rounded-lg bg-white p-4 shadow-sm"
        >
          <h2 className="font-semibold">Add item</h2>
          <input
            type="text"
            placeholder="Item name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
          />
          <input
            type="number"
            placeholder="Price in ₹"
            min="1"
            step="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
          />
          <label className="block cursor-pointer rounded-lg border border-dashed border-gray-300 p-3 text-center text-sm text-gray-600 hover:bg-gray-50">
            {imageFile ? imageFile.name : "Choose a photo (optional)"}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                chooseImage(e.target.files?.[0] ?? null);
                e.target.value = "";
              }}
              className="hidden"
            />
          </label>
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Item preview"
              className="h-32 w-32 rounded-lg object-cover"
            />
          )}
          {uploadError && (
            <p className="text-sm text-red-500">{uploadError}</p>
          )}
          {addError && (
            <p className="text-sm text-red-500">{addError.message}</p>
          )}
          <button
            type="submit"
            disabled={adding || uploading}
            className="w-full rounded-lg bg-[#E23744] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d32f3a] disabled:opacity-50"
          >
            {uploading ? "Uploading photo..." : adding ? "Adding..." : "Add Item"}
          </button>
        </form>

        {loading && <p className="text-gray-500">Loading...</p>}

        {error && <p className="text-red-500">{error.message}</p>}

        {!loading && !error && menuItems.length === 0 && (
          <p className="text-gray-500">No menu items yet</p>
        )}

        {availableError && (
          <p className="text-red-500">{availableError.message}</p>
        )}

        {deleteError && <p className="text-red-500">{deleteError.message}</p>}

        {menuItems.map((item: any) => (
          <div
            key={item.id}
            className={`flex items-start justify-between gap-4 rounded-lg bg-white p-4 shadow-sm ${
              item.isAvailable ? "" : "opacity-60"
            }`}
          >
            {item.image && (
              <img
                src={item.image}
                alt={item.name}
                className="h-16 w-16 shrink-0 rounded-lg object-cover"
              />
            )}
            <div className="flex-1 space-y-1">
              <h2 className="font-semibold">{item.name}</h2>
              {item.description && (
                <p className="text-sm text-gray-600">{item.description}</p>
              )}
              {!item.isAvailable && (
                <p className="text-xs font-medium text-gray-500">
                  Not available
                </p>
              )}
            </div>
            <div className="flex flex-col items-end gap-2">
              <p className="font-semibold">₹{item.price}</p>
              <button
                type="button"
                onClick={() => toggleAvailable(item.id, item.isAvailable)}
                disabled={busyId === item.id}
                className="rounded-lg border border-gray-300 px-3 py-1 text-xs font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              >
                {busyId === item.id
                  ? "Saving..."
                  : item.isAvailable
                    ? "Mark sold out"
                    : "Mark available"}
              </button>
              <button
                type="button"
                onClick={() => setItemToDelete({ id: item.id, name: item.name })}
                disabled={busyId === item.id}
                className="rounded-lg px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmModal
        open={itemToDelete !== null}
        title="Delete item"
        message={`Delete "${itemToDelete?.name}" from the menu?`}
        confirmText="Delete"
        loading={busyId !== null && busyId === itemToDelete?.id}
        onConfirm={confirmDelete}
        onCancel={() => setItemToDelete(null)}
      />
    </div>
  );
};

export default MenuItems;
