import { Link, useParams } from "react-router-dom";
import { useMenuItems } from "./hooks/useMenuItems.ts";

const MenuItems = () => {
  const { restaurantId } = useParams();
  const { menuItems, loading, error } = useMenuItems(Number(restaurantId));

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-2xl font-bold">Menu</h1>

        <Link to="/my-restaurants" className="text-sm text-[#E23744] hover:underline">
          Back to My Restaurants
        </Link>

        {loading && <p className="text-gray-500">Loading...</p>}

        {error && <p className="text-red-500">{error.message}</p>}

        {!loading && !error && menuItems.length === 0 && (
          <p className="text-gray-500">No menu items yet</p>
        )}

        {menuItems.map((item) => (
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
                <p className="text-xs font-medium text-gray-500">Not available</p>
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
