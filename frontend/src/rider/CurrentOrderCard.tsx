import type { RiderOrder } from "../types.ts";
import { useUpdateRiderOrderStatus } from "./hooks/useUpdateRiderOrderStatus.ts";

interface Props {
  order: RiderOrder;
  onUpdated: (orderStatus: "picked_up" | "delivered") => void;
}

const CurrentOrderCard = ({ order, onUpdated }: Props) => {
  const { updateStatus, loading, error } = useUpdateRiderOrderStatus();
  const next =
    order.orderStatus === "rider_assigned" ? "picked_up" : "delivered";

  const handleClick = async () => {
    const result = await updateStatus(order.id, next);
    if (result) {
      onUpdated(result.orderStatus);
    }
  };
  return (
    <div className="space-y-3 rounded-lg bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Order #{order.id}</h2>
        <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold capitalize text-orange-600">
          {order.orderStatus.replaceAll("_", " ")}
        </span>
      </div>

      <div className="text-sm">
        <p className="text-gray-500">Pick up from</p>
        <p className="font-medium">{order.restaurantName}</p>
      </div>

      <div className="text-sm">
        <p className="text-gray-500">Deliver to</p>
        <p className="font-medium">{order.formattedAddress}</p>
        <a href={`tel:${order.mobile}`} className="text-[#E23744]">
          {order.mobile}
        </a>
      </div>

      <ul className="space-y-1 text-sm">
        {order.items.map((item) => (
          <li key={item.id} className="flex justify-between">
            <span>
              {item.name} x {item.quantity}
            </span>
          </li>
        ))}
      </ul>

      <p className="text-sm">
        <span className="text-gray-500">You earn:</span>{" "}
        <span className="font-semibold text-green-600">
          ₹{order.riderAmount}
        </span>
      </p>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <button
        onClick={handleClick}
        disabled={loading}
        className="w-full rounded-lg bg-[#E23744] py-2 text-sm font-semibold text-white hover:bg-[#d32f3a] disabled:opacity-50"
      >
        {loading
          ? "Please wait..."
          : next === "picked_up"
            ? "Picked up"
            : "Delivered"}
      </button>
    </div>
  );
};

export default CurrentOrderCard;
