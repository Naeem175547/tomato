import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAddToCart } from "../cart/hooks/useAddToCart.ts";
import { useMyCart } from "../cart/hooks/useMyCart.ts";
import { useMenuItems } from "../menu-item/hooks/useMenuItems.ts";
import { useRestaurant } from "./hooks/useRestaurant.ts";

const RestaurantPage = () => {
  const { restaurantId } = useParams();
  const id = Number(restaurantId);
  const { restaurant, loading, error } = useRestaurant(id);
  const {
    menuItems,
    loading: menuLoading,
    error: menuError,
  } = useMenuItems(id);
  const { cart } = useMyCart();
  const { addToCart, error: addError } = useAddToCart(true);
  const [addingId, setAddingId] = useState<number | null>(null);

  const quantityInCart = (menuItemId: number) =>
    cart?.items.find((cartItem) => cartItem.menuItem.id === menuItemId)
      ?.quantity ?? 0;

  const handleAdd = async (menuItemId: number) => {
    setAddingId(menuItemId);
    await addToCart(menuItemId).catch(() => null);
    setAddingId(null);
  };

  if (loading) {
    return <p className="p-6 text-gray-500">Loading...</p>;
  }

  if (error || !restaurant) {
    return (
      <div className="space-y-2 p-6">
        <p className="text-red-500">{error?.message ?? "Restaurant not found"}</p>
        <Link to="/" className="text-sm text-[#E23744] hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-2xl space-y-4">
        <Link to="/" className="text-sm text-[#E23744] hover:underline">
          Back to Home
        </Link>

        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          {restaurant.image && (
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="h-48 w-full object-cover"
            />
          )}
          <div className="space-y-1 p-4">
            <div className="flex items-center justify-between gap-2">
              <h1 className="text-2xl font-bold">{restaurant.name}</h1>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  restaurant.isOpen
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {restaurant.isOpen ? "Open" : "Closed"}
              </span>
            </div>
            {restaurant.description && (
              <p className="text-gray-600">{restaurant.description}</p>
            )}
            {restaurant.formattedAddress && (
              <p className="text-sm text-gray-500">
                {restaurant.formattedAddress}
              </p>
            )}
            <p className="text-sm text-gray-500">{restaurant.phone}</p>
          </div>
        </div>

        <h2 className="text-xl font-bold">Menu</h2>

        {menuLoading && <p className="text-gray-500">Loading menu...</p>}

        {menuError && <p className="text-red-500">{menuError.message}</p>}

        {addError && <p className="text-red-500">{addError.message}</p>}

        {!menuLoading && !menuError && menuItems.length === 0 && (
          <p className="text-gray-500">No items yet</p>
        )}

        <ul className="space-y-3">
          {menuItems.map((item) => (
            <li
              key={item.id}
              className={`flex gap-4 rounded-lg bg-white p-4 shadow-sm ${
                item.isAvailable ? "" : "opacity-60"
              }`}
            >
              <div className="flex-1 space-y-1">
                <h3 className="font-semibold">{item.name}</h3>
                {item.description && (
                  <p className="text-sm text-gray-500">{item.description}</p>
                )}
                <p className="font-semibold">₹{item.price}</p>
                {!item.isAvailable && (
                  <p className="text-sm text-red-500">Sold out</p>
                )}
              </div>
              <div className="flex shrink-0 flex-col items-center gap-2">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-24 rounded-lg object-cover"
                  />
                )}
                <button
                  type="button"
                  onClick={() => handleAdd(item.id)}
                  disabled={
                    !restaurant.isOpen ||
                    !item.isAvailable ||
                    addingId === item.id
                  }
                  className="w-24 rounded-lg border border-[#E23744] py-1 text-sm font-semibold text-[#E23744] hover:bg-red-50 disabled:cursor-not-allowed disabled:border-gray-200 disabled:text-gray-400"
                >
                  {addingId === item.id
                    ? "Adding..."
                    : quantityInCart(item.id) > 0
                      ? `Added (${quantityInCart(item.id)})`
                      : "Add"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RestaurantPage;
