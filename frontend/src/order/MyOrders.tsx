import { Link } from "react-router-dom";
import { useMyOrders } from "./hooks/useMyOrders.ts";
import { usePayWithRazorpay } from "./hooks/usePayWithRazorpay.ts";
import { usePayWithStripe } from "./hooks/usePayWithStripe.ts";

const MyOrders = () => {
  const { orders, loading, error } = useMyOrders();
  const { pay, payingId, paidId, error: payError } = usePayWithRazorpay();
  const { payWithStripe, stripePayingId, stripeError } = usePayWithStripe();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-2xl space-y-4">
        <Link to="/" className="text-sm text-[#E23744] hover:underline">
          Back to Home
        </Link>

        <h1 className="text-2xl font-bold">My orders</h1>

        {loading && <p className="text-gray-500">Loading orders...</p>}

        {error && <p className="text-red-500">{error.message}</p>}

        {payError && <p className="text-red-500">{payError}</p>}

        {stripeError && <p className="text-red-500">{stripeError}</p>}

        {!loading && !error && orders.length === 0 && (
          <p className="text-gray-500">No orders yet</p>
        )}

        <ul className="space-y-3">
          {orders.map((order) => (
            <li
              key={order.id}
              className="space-y-2 rounded-lg bg-white p-4 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <Link
                  to={`/restaurants/${order.restaurantId}`}
                  className="font-semibold hover:underline"
                >
                  {order.restaurantName}
                </Link>
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold capitalize text-gray-700">
                  {order.orderStatus.replaceAll("_", " ")}
                </span>
              </div>

              <p className="text-sm text-gray-500">
                Order #{order.id} · {new Date(order.createdAt).toLocaleString()}
              </p>

              <ul className="text-sm text-gray-700">
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.name} x {item.quantity}
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between border-t border-gray-100 pt-2 text-sm">
                <span className="capitalize text-gray-500">
                  {order.paymentMethod} · payment {order.paymentStatus}
                </span>
                <span className="font-bold">₹{order.totalAmount}</span>
              </div>

              {order.paymentMethod === "razorpay" &&
                order.paymentStatus === "pending" &&
                order.orderStatus !== "cancelled" &&
                (paidId === order.id ? (
                  <p className="text-sm font-semibold text-green-600">
                    Payment successful
                  </p>
                ) : (
                  <button
                    onClick={() => pay(order.id)}
                    disabled={payingId !== null}
                    className="w-full rounded-lg bg-[#E23744] py-2 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    {payingId === order.id ? "Opening payment..." : "Pay now"}
                  </button>
                ))}

              {order.paymentMethod === "stripe" &&
                order.paymentStatus === "pending" &&
                order.orderStatus !== "cancelled" && (
                  <button
                    onClick={() => payWithStripe(order.id)}
                    disabled={stripePayingId !== null}
                    className="w-full rounded-lg bg-[#E23744] py-2 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    {stripePayingId === order.id
                      ? "Opening payment..."
                      : "Pay now"}
                  </button>
                )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MyOrders;
