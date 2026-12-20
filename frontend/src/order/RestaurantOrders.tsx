import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useRestaurantOrders } from "./hooks/useRestaurantOrders.ts";
import { useUpdateOrderStatus } from "./hooks/useUpdateOrderStatus.ts";

const nextStatus: Record<string, { value: string; label: string }> = {
  placed: { value: "accepted", label: "Accept" },
  accepted: { value: "preparing", label: "Start preparing" },
  preparing: { value: "ready_for_rider", label: "Ready for rider" },
};

const RestaurantOrders = () => {
  const { restaurantId } = useParams();
  const { orders, loading, error } = useRestaurantOrders(Number(restaurantId));
  const { updateOrderStatus, error: updateError } = useUpdateOrderStatus();
  const [busyId, setBusyId] = useState<number | null>(null);

  const handleNext = async (orderId: number, orderStatus: string) => {
    setBusyId(orderId);
    await updateOrderStatus(orderId, orderStatus).catch(() => null);
    setBusyId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-2xl space-y-4">
        <Link
          to="/my-restaurants"
          className="text-sm text-[#E23744] hover:underline"
        >
          Back to My Restaurants
        </Link>

        <h1 className="text-2xl font-bold">Orders</h1>

        {loading && <p className="text-gray-500">Loading orders...</p>}

        {error && <p className="text-red-500">{error.message}</p>}

        {updateError && <p className="text-red-500">{updateError.message}</p>}

        {!loading && !error && orders.length === 0 && (
          <p className="text-gray-500">No paid orders yet</p>
        )}

        <ul className="space-y-3">
          {orders.map((order) => {
            const next = nextStatus[order.orderStatus];
            return (
              <li
                key={order.id}
                className="space-y-2 rounded-lg bg-white p-4 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">Order #{order.id}</span>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold capitalize text-gray-700">
                    {order.orderStatus.replaceAll("_", " ")}
                  </span>
                </div>

                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleString()}
                </p>

                <ul className="text-sm text-gray-700">
                  {order.items.map((item) => (
                    <li key={item.id}>
                      {item.name} x {item.quantity}
                    </li>
                  ))}
                </ul>

                <p className="text-sm text-gray-500">
                  {order.formattedAddress} · {order.mobile}
                </p>

                <div className="flex items-center justify-between border-t border-gray-100 pt-2">
                  <span className="font-bold">₹{order.totalAmount}</span>
                  {next && (
                    <button
                      type="button"
                      onClick={() => handleNext(order.id, next.value)}
                      disabled={busyId === order.id}
                      className="rounded-lg bg-[#E23744] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d32f3a] disabled:cursor-not-allowed disabled:bg-gray-200"
                    >
                      {busyId === order.id ? "Saving..." : next.label}
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default RestaurantOrders;
