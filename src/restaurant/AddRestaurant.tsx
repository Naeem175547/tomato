import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCreateRestaurant } from "./hooks/useCreateRestaurant.ts";

const AddRestaurant = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [address, setAddress] = useState("");
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [formError, setFormError] = useState("");

  const { createRestaurant, loading, error } = useCreateRestaurant();

  const getLocation = () => {
    if (!navigator.geolocation) {
      setLocationError("Location is not supported in this browser");
      return;
    }

    setLocating(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setLatitude(lat);
        setLongitude(lng);

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
          );
          const data = await res.json();
          setAddress(data.display_name ?? "");
        } catch {
          setAddress("");
        } finally {
          setLocating(false);
        }
      },
      () => {
        setLocationError("Please allow location access");
        setLocating(false);
      },
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (latitude === null || longitude === null) {
      setFormError("Please use your current location first");
      return;
    }

    try {
      await createRestaurant({
        name,
        phone,
        description: description || undefined,
        latitude,
        longitude,
        formattedAddress: address || undefined,
      });
      navigate("/my-restaurants");
    } catch {
      return;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-4">
        <h1 className="text-2xl font-bold">Add Restaurant</h1>

        <div className="space-y-4 rounded-lg bg-white p-4 shadow-sm">
          <input
            type="text"
            placeholder="Restaurant name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
          />

          <input
            type="tel"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
          />

          <button
            type="button"
            onClick={getLocation}
            disabled={locating}
            className="w-full rounded-lg border border-[#E23744] px-4 py-2 text-sm font-semibold text-[#E23744] hover:bg-red-50 disabled:opacity-50"
          >
            {locating ? "Finding location..." : "Use my current location"}
          </button>

          {latitude !== null && longitude !== null && (
            <p className="text-sm text-gray-600">
              {address || `${latitude}, ${longitude}`}
            </p>
          )}

          {locationError && (
            <p className="text-sm text-red-500">{locationError}</p>
          )}
        </div>

        {(formError || error) && (
          <p className="text-sm text-red-500">{formError || error?.message}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#E23744] px-4 py-3 text-sm font-semibold text-white hover:bg-[#d32f3a] disabled:opacity-50"
        >
          {loading ? "Saving..." : "Add Restaurant"}
        </button>

        <Link to="/my-restaurants" className="text-sm text-[#E23744] hover:underline">
          Back to My Restaurants
        </Link>
      </form>
    </div>
  );
};

export default AddRestaurant;
