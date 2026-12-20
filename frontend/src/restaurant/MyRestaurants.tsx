import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { restaurantService } from "../config.ts";
import { MY_RESTAURANTS } from "../graphql/restaurant/queries.ts";
import type { Restaurant } from "../types.ts";
import { useSetRestaurantOpen } from "./hooks/useSetRestaurantOpen.ts";
import { useUpdateRestaurant } from "./hooks/useUpdateRestaurant.ts";

interface MyRestaurantsResponse {
  data: { myRestaurants: Restaurant[] } | null;
  errors?: { message: string }[];
}

const MyRestaurants = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);
  const { setRestaurantOpen, error: openError } = useSetRestaurantOpen();
  const { updateRestaurant, error: updateError } = useUpdateRestaurant();

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const startEdit = (restaurant: Restaurant) => {
    setEditingId(restaurant.id);
    setEditName(restaurant.name);
    setEditPhone(restaurant.phone);
    setEditDescription(restaurant.description ?? "");
  };

  const saveEdit = async (id: number) => {
    setBusyId(id);
    try {
      await updateRestaurant(id, {
        name: editName,
        phone: editPhone,
        description: editDescription,
      });
      setRestaurants((list) =>
        list.map((r) =>
          r.id === id
            ? {
                ...r,
                name: editName,
                phone: editPhone,
                description: editDescription || null,
              }
            : r,
        ),
      );
      setEditingId(null);
    } catch {
      return;
    } finally {
      setBusyId(null);
    }
  };

  const toggleOpen = async (restaurant: Restaurant) => {
    setBusyId(restaurant.id);
    try {
      await setRestaurantOpen(restaurant.id, !restaurant.isOpen);
      setRestaurants((list) =>
        list.map((r) =>
          r.id === restaurant.id ? { ...r, isOpen: !restaurant.isOpen } : r,
        ),
      );
    } catch {
      return;
    } finally {
      setBusyId(null);
    }
  };

  useEffect(() => {
    axios
      .post<MyRestaurantsResponse>(
        `${restaurantService}/graphql`,
        { query: MY_RESTAURANTS },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      )
      .then(({ data }) => {
        if (data.errors) {
          setError(data.errors[0].message);
        } else {
          setRestaurants(data.data?.myRestaurants ?? []);
        }
      })
      .catch(() => setError("Could not load restaurants"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">My Restaurants</h1>
          <Link
            to="/add-restaurant"
            className="rounded-lg bg-[#E23744] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d32f3a]"
          >
            Add Restaurant
          </Link>
        </div>

        {loading && <p className="text-gray-500">Loading...</p>}

        {error && <p className="text-red-500">{error}</p>}

        {openError && <p className="text-red-500">{openError.message}</p>}

        {updateError && <p className="text-red-500">{updateError.message}</p>}

        {!loading && !error && restaurants.length === 0 && (
          <p className="text-gray-500">No restaurants yet</p>
        )}

        {restaurants.map((r) => (
          <div key={r.id} className="space-y-2 rounded-lg bg-white p-4 shadow-sm">
            {r.image && (
              <img
                src={r.image}
                alt={r.name}
                className="h-40 w-full rounded-lg object-cover"
              />
            )}

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">{r.name}</h2>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  r.isOpen
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {r.isOpen ? "Open" : "Closed"}
              </span>
            </div>

            {editingId === r.id ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="Restaurant name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
                />
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="Phone number"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
                />
                <textarea
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  placeholder="Description"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => saveEdit(r.id)}
                    disabled={busyId === r.id}
                    className="rounded-lg bg-[#E23744] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d32f3a] disabled:opacity-50"
                  >
                    {busyId === r.id ? "Saving..." : "Save"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-sm text-gray-500">{r.phone}</p>
                {r.description && (
                  <p className="text-sm text-gray-600">{r.description}</p>
                )}
              </>
            )}

            {r.formattedAddress && (
              <p className="text-sm text-gray-500">{r.formattedAddress}</p>
            )}

            <p
              className={`text-xs font-medium ${
                r.isVerified ? "text-green-600" : "text-yellow-600"
              }`}
            >
              {r.isVerified ? "Verified" : "Waiting for admin verification"}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => toggleOpen(r)}
                disabled={busyId === r.id}
                className={`rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50 ${
                  r.isOpen
                    ? "bg-gray-600 hover:bg-gray-700"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {busyId === r.id
                  ? "Saving..."
                  : r.isOpen
                    ? "Close Restaurant"
                    : "Open Restaurant"}
              </button>

              {editingId !== r.id && (
                <button
                  type="button"
                  onClick={() => startEdit(r)}
                  className="rounded-lg border border-[#E23744] px-4 py-2 text-sm font-semibold text-[#E23744] hover:bg-red-50"
                >
                  Edit
                </button>
              )}

              <Link
                to={`/restaurants/${r.id}/menu`}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Menu
              </Link>

              <Link
                to={`/restaurants/${r.id}/orders`}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Orders
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyRestaurants;
