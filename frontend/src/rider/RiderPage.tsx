import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCurrentLocation } from "../hooks/useCurrentLocation.ts";
import { socket } from "../socket.ts";
import type { OrderAvailable } from "../types.ts";
import CurrentOrderCard from "./CurrentOrderCard.tsx";
import { useAcceptOrder } from "./hooks/useAcceptOrder.ts";
import { useCurrentRiderOrder } from "./hooks/useCurrentRiderOrder.ts";
import { useRiderProfile } from "./hooks/useRiderProfile.ts";
import { useUpdateAvailability } from "./hooks/useUpdateAvailability.ts";
import RiderProfileForm from "./RiderProfileForm.tsx";

const RiderPage = () => {
  const { rider, setRider, loading, error } = useRiderProfile();
  const [newOrders, setNewOrders] = useState<OrderAvailable[]>([]);

  useEffect(() => {
    const onOrderAvailable = (data: OrderAvailable) => {
      setNewOrders((current) =>
        current.some((o) => o.orderId === data.orderId)
          ? current
          : [data, ...current],
      );
    };

    socket.connect();
    socket.on("order:available", onOrderAvailable);

    return () => {
      socket.off("order:available", onOrderAvailable);
      socket.disconnect();
    };
  }, []);

  const {
    order,
    setOrder,
    reload: reloadOrder,
    loading: orderLoading,
    error: orderError,
  } = useCurrentRiderOrder();

  const { acceptOrder, acceptingId, error: acceptError } = useAcceptOrder();

  const handleAccept = async (orderId: number) => {
    const result = await acceptOrder(orderId);
    if (result) {
      setNewOrders([]);
      setRider((current) => current && { ...current, isAvailable: false });
      await reloadOrder();
    }
  };

  const handleOrderUpdated = (orderStatus: "picked_up" | "delivered") => {
    if (orderStatus === "delivered") {
      setOrder(null);
      setRider((current) => current && { ...current, isAvailable: true });
      return;
    }
    setOrder((current) => current && { ...current, orderStatus });
  };
  const { latitude, longitude, locationError, locating } = useCurrentLocation();
  const {
    updateAvailability,
    loading: changing,
    error: availabilityError,
  } = useUpdateAvailability();

  const toggleOnline = async () => {
    if (!rider) return;

    const updated = rider.isAvailable
      ? await updateAvailability({ isAvailable: false })
      : await updateAvailability({
          isAvailable: true,
          latitude: latitude ?? undefined,
          longitude: longitude ?? undefined,
        });

    if (updated) {
      setRider(updated);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-md space-y-4">
        <Link to="/" className="text-sm text-[#E23744] hover:underline">
          Back to Home
        </Link>

        <h1 className="text-2xl font-bold">Rider</h1>
        {loading && <p className="text-gray-500">Loading profile...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && !error && !rider && (
          <RiderProfileForm onCreated={setRider} />
        )}
        {rider && (
          <div className="space-y-2 rounded-lg bg-white p-4 shadow-sm">
            <p className="text-sm">
              <span className="text-gray-500">Phone:</span> {rider.phone}
            </p>
            <p className="text-sm">
              <span className="text-gray-500">Driving licence:</span>{" "}
              {rider.drivingLicenseNumber}
            </p>
            <p className="text-sm">
              <span className="text-gray-500">Verified:</span>{" "}
              {rider.isVerified ? (
                <span className="font-semibold text-green-600">Yes</span>
              ) : (
                <span className="font-semibold text-orange-500">
                  Waiting for admin
                </span>
              )}
            </p>
            <p className="text-sm">
              <span className="text-gray-500">Status:</span>{" "}
              {rider.isAvailable ? (
                <span className="font-semibold text-green-600">Online</span>
              ) : (
                <span className="font-semibold text-gray-500">Offline</span>
              )}
            </p>

            {rider.isVerified && (
              <button
                onClick={toggleOnline}
                disabled={changing || (!rider.isAvailable && latitude === null)}
                className={`w-full rounded-lg py-2 text-sm font-semibold text-white disabled:opacity-50 ${
                  rider.isAvailable
                    ? "bg-gray-500 hover:bg-gray-600"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {changing
                  ? "Please wait..."
                  : rider.isAvailable
                    ? "Go offline"
                    : locating
                      ? "Getting location..."
                      : "Go online"}
              </button>
            )}

            {!rider.isAvailable && locationError && (
              <p className="text-sm text-red-500">{locationError}</p>
            )}

            {availabilityError && (
              <p className="text-sm text-red-500">{availabilityError}</p>
            )}
          </div>
        )}

        {rider && orderLoading && (
          <p className="text-gray-500">Loading current order...</p>
        )}

        {rider && orderError && <p className="text-red-500">{orderError}</p>}

        {rider && order && (
          <CurrentOrderCard order={order} onUpdated={handleOrderUpdated} />
        )}

        {rider?.isAvailable && !order && (
          <div className="space-y-2 rounded-lg bg-white p-4 shadow-sm">
            <h2 className="font-semibold">New orders</h2>

            {newOrders.length === 0 && (
              <p className="text-sm text-gray-500">
                Waiting for orders near you...
              </p>
            )}

            {acceptError && (
              <p className="text-sm text-red-500">{acceptError}</p>
            )}

            <ul className="space-y-2">
              {newOrders.map((o) => (
                <li
                  key={o.orderId}
                  className="flex items-center justify-between rounded-lg border border-gray-200 p-3 text-sm"
                >
                  <div>
                    <p className="font-medium">Order #{o.orderId}</p>
                    <p className="text-gray-500">{o.distanceKm} km away</p>
                  </div>
                  <button
                    onClick={() => handleAccept(o.orderId)}
                    disabled={acceptingId !== null}
                    className="rounded-lg bg-[#E23744] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d32f3a] disabled:opacity-50"
                  >
                    {acceptingId === o.orderId ? "Accepting..." : "Accept"}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiderPage;
