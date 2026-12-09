import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { useEffect, useState } from "react";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import { Link, useNavigate } from "react-router-dom";
import { useUploadImage } from "../hooks/useUploadImage.ts";
import { errorMessage } from "../utils/errorMessage.ts";
import { useCreateRestaurant } from "./hooks/useCreateRestaurant.ts";

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const ClickToMovePin = ({
  onPick,
}: {
  onPick: (lat: number, lng: number) => void;
}) => {
  useMapEvents({
    click: (e) => onPick(e.latlng.lat, e.latlng.lng),
  });
  return null;
};

const MoveMapTo = ({ lat, lng }: { lat: number; lng: number }) => {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lng], map.getZoom());
  }, [lat, lng, map]);
  return null;
};

interface PlaceResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

const AddRestaurant = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [address, setAddress] = useState("");
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [formError, setFormError] = useState("");

  const { createRestaurant, loading, error } = useCreateRestaurant();
  const { uploadImage, uploading } = useUploadImage();
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  const chooseImage = (file: File | null) => {
    setImageFile(file);
    setImagePreview(file ? URL.createObjectURL(file) : "");
  };

  const findAddress = async (lat: number, lng: number) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
      );
      const data = await res.json();
      setAddress(data.display_name ?? "");
    } catch {
      setAddress("");
    }
  };

  const [search, setSearch] = useState("");
  const [results, setResults] = useState<PlaceResult[]>([]);
  const [searching, setSearching] = useState(false);

  const searchPlace = async () => {
    if (!search.trim()) return;
    setSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=in&q=${encodeURIComponent(search)}`,
      );
      setResults(await res.json());
    } catch {
      setResults([]);
    } finally {
      setSearching(false);
    }
  };

  const choosePlace = (place: PlaceResult) => {
    setResults([]);
    setSearch(place.display_name);
    pickOnMap(Number(place.lat), Number(place.lon));
  };

  const pickOnMap = (lat: number, lng: number) => {
    setLatitude(lat);
    setLongitude(lng);
    setAccuracy(null);
    findAddress(lat, lng);
  };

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
        setAccuracy(Math.round(position.coords.accuracy));
        await findAddress(lat, lng);
        setLocating(false);
      },
      () => {
        setLocationError("Please allow location access");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setFormError("");

    if (latitude === null || longitude === null) {
      setFormError("Please use your current location first");
      return;
    }

    let image: string | undefined;
    if (imageFile) {
      try {
        image = await uploadImage(imageFile);
      } catch (err) {
        setFormError(errorMessage(err, "Image upload failed"));
        return;
      }
    }

    try {
      await createRestaurant({
        name,
        phone,
        description: description || undefined,
        latitude,
        longitude,
        formattedAddress: address || undefined,
        image,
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

          <label className="block cursor-pointer rounded-lg border border-dashed border-gray-300 p-4 text-center text-sm text-gray-600 hover:bg-gray-50">
            {imageFile ? imageFile.name : "Choose a restaurant photo (optional)"}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => chooseImage(e.target.files?.[0] ?? null)}
              className="hidden"
            />
          </label>

          {imagePreview && (
            <img
              src={imagePreview}
              alt="Restaurant preview"
              className="h-40 w-full rounded-lg object-cover"
            />
          )}

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search area or street, e.g. Bijnor"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  searchPlace();
                }
              }}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
            />
            <button
              type="button"
              onClick={searchPlace}
              disabled={searching}
              className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-900 disabled:opacity-50"
            >
              {searching ? "..." : "Search"}
            </button>
          </div>

          {results.length > 0 && (
            <ul className="divide-y divide-gray-100 rounded-lg border border-gray-200">
              {results.map((place) => (
                <li key={place.place_id}>
                  <button
                    type="button"
                    onClick={() => choosePlace(place)}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50"
                  >
                    {place.display_name}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={getLocation}
            disabled={locating}
            className="w-full rounded-lg border border-[#E23744] px-4 py-2 text-sm font-semibold text-[#E23744] hover:bg-red-50 disabled:opacity-50"
          >
            {locating ? "Finding location..." : "Use my current location"}
          </button>

          {latitude !== null && longitude !== null && (
            <MapContainer
              center={[latitude, longitude]}
              zoom={16}
              className="h-64 w-full rounded-lg"
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
              />
              <Marker position={[latitude, longitude]} />
              <ClickToMovePin onPick={pickOnMap} />
              <MoveMapTo lat={latitude} lng={longitude} />
            </MapContainer>
          )}

          {latitude !== null && longitude !== null && (
            <div className="space-y-1">
              <textarea
                placeholder="Restaurant address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-[#E23744]"
              />
              <p className="text-xs text-gray-500">
                {accuracy !== null
                  ? `Browser guess, accurate to about ${accuracy} m. Click your exact place on the map.`
                  : "Pin set by you on the map."}
              </p>
            </div>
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
          disabled={loading || uploading}
          className="w-full rounded-lg bg-[#E23744] px-4 py-3 text-sm font-semibold text-white hover:bg-[#d32f3a] disabled:opacity-50"
        >
          {uploading
            ? "Uploading photo..."
            : loading
              ? "Saving..."
              : "Add Restaurant"}
        </button>

        <Link
          to="/my-restaurants"
          className="text-sm text-[#E23744] hover:underline"
        >
          Back to My Restaurants
        </Link>
      </form>
    </div>
  );
};

export default AddRestaurant;
