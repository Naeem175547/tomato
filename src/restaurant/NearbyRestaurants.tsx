import { Link } from "react-router-dom";
import { useCurrentLocation } from "../hooks/useCurrentLocation.ts";
import { useNearbyRestaurants } from "./hooks/useNearbyRestaurants.ts";

const NearbyRestaurants = () => {
  const { latitude, longitude, locationError, locating } = useCurrentLocation();
  const { restaurants, loading, error } = useNearbyRestaurants(
    latitude,
    longitude,
  );

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Restaurants near you</h2>

      {locating && <p className="text-gray-500">Finding your location...</p>}

      {locationError && <p className="text-red-500">{locationError}</p>}

      {loading && <p className="text-gray-500">Loading restaurants...</p>}

      {error && <p className="text-red-500">{error.message}</p>}

      {!locating && !loading && !error && !locationError && restaurants.length === 0 && (
        <p className="text-gray-500">No restaurants near you yet</p>
      )}

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {restaurants.map((r) => (
          <Link
            to={`/restaurants/${r.id}`}
            key={r.id}
            className={`overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-md ${
              r.isOpen ? "" : "opacity-70"
            }`}
          >
            <div className="relative h-32 w-full bg-gray-100">
              {r.image && (
                <img
                  src={r.image}
                  alt={r.name}
                  className={`h-full w-full object-cover ${
                    r.isOpen ? "" : "grayscale"
                  }`}
                />
              )}
              {!r.isOpen && (
                <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-sm font-semibold text-white">
                  Closed
                </span>
              )}
            </div>
            <div className="space-y-1 p-3">
              <h3 className="truncate font-semibold">{r.name}</h3>
              <p className="text-sm text-gray-500">{r.distanceKm} km away</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NearbyRestaurants;
