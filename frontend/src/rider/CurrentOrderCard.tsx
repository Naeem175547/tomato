import type { RiderOrder } from "../types.ts";

interface Props {
  order: RiderOrder;
}

const CurrentOrderCard = ({ order }: Props) => {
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
    </div>
  );
};

export default CurrentOrderCard;
