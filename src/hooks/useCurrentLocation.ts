import { useEffect, useState } from "react";

const supported = "geolocation" in navigator;

export const useCurrentLocation = () => {
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [locationError, setLocationError] = useState(
    supported ? "" : "Location is not supported in this browser",
  );
  const [locating, setLocating] = useState(supported);

  useEffect(() => {
    if (!supported) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setLocating(false);
      },
      () => {
        setLocationError("Please allow location to see restaurants near you");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  }, []);

  return { latitude, longitude, locationError, locating };
};
