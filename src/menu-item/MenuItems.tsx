import { useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { useCreateMenuItem } from "./hooks/useCreateMenuItem.ts";
import { useMenuItems } from "./hooks/useMenuItems.ts";

const MenuItems = () => {
  const { restaurantId } = useParams();
  const { menuItems, loading, error } = useMenuItems(Number(restaurantId));
  const {
    createMenuItem,
    loading: adding,
    error: addError,
  } = useCreateMenuItem();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const handleAdd = async (e: any) => {
    e.preventDefault();
    try {
      await createMenuItem({
        restaurantId: Number(restaurantId),
        name,
        description: description || undefined,
        price: Number(price),
      });
      setName("");
      setDescription("");
      setPrice("");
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
          {addError && (
            <p className="text-sm text-red-500">{addError.message}</p>
          )}
          <button
            type="submit"
            disabled={adding}
            className="w-full rounded-lg bg-[#E23744] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d32f3a] disabled:opacity-50"
          >
            {adding ? "Adding..." : "Add Item"}
          </button>
        </form>

        {loading && <p className="text-gray-500">Loading...</p>}

        {error && <p className="text-red-500">{error.message}</p>}

        {!loading && !error && menuItems.length === 0 && (
          <p className="text-gray-500">No menu items yet</p>
        )}

        {menuItems.map((item: any) => (
          <div
            key={item.id}
            className={`flex items-start justify-between gap-4 rounded-lg bg-white p-4 shadow-sm ${
              item.isAvailable ? "" : "opacity-60"
            }`}
          >
            <div className="space-y-1">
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
            <p className="font-semibold">₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuItems;
