import { useCallback, useEffect, useState } from "react";

const supported = "geolocation" in navigator;

export const useCurrentLocation = (auto = true) => {
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [locationError, setLocationError] = useState(
    supported ? "" : "Location is not supported in this browser",
  );
  const [locating, setLocating] = useState(supported && auto);

  const requestLocation = useCallback(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);
        setLocating(false);
      },
      () => {
        setLocationError("Please allow location access");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  }, []);

  useEffect(() => {
    if (supported && auto) {
      requestLocation();
    }
  }, [auto, requestLocation]);

  const locate = () => {
    if (!supported) return;
    setLocating(true);
    setLocationError("");
    requestLocation();
  };

  return { latitude, longitude, locationError, locating, locate };
};
