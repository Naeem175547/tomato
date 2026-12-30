import { useState } from "react";
import { Link } from "react-router-dom";
import SelectAddress from "../address/SelectAddress.tsx";
import ConfirmModal from "../components/ConfirmModal.tsx";
import { usePayWithRazorpay } from "../order/hooks/usePayWithRazorpay.ts";
import { usePayWithStripe } from "../order/hooks/usePayWithStripe.ts";
import { usePlaceOrder } from "../order/hooks/usePlaceOrder.ts";
import { useAddToCart } from "./hooks/useAddToCart.ts";
import { useClearCart } from "./hooks/useClearCart.ts";
import { useDecreaseCartItem } from "./hooks/useDecreaseCartItem.ts";
import { useMyCart } from "./hooks/useMyCart.ts";

const CartPage = () => {
  const { cart, loading, error } = useMyCart();
  const { addToCart, error: addError } = useAddToCart(true);
  const { decreaseCartItem, error: decreaseError } = useDecreaseCartItem();
  const [busyId, setBusyId] = useState<number | null>(null);
  const { clearCart, loading: clearing, error: clearError } = useClearCart();
  const [confirmClear, setConfirmClear] = useState(false);
  const [addressId, setAddressId] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState("razorpay");
  const { placeOrder, loading: placing, error: placeError } = usePlaceOrder();
  const { pay, payingId, paidId, error: payError } = usePayWithRazorpay();
  const { payWithStripe, stripePayingId, stripeError } = usePayWithStripe();
  const [placedOrder, setPlacedOrder] = useState<{
    id: number;
    totalAmount: number;
  } | null>(null);

  const changeQuantity = async (menuItemId: number, increase: boolean) => {
    setBusyId(menuItemId);
    const change = increase ? addToCart : decreaseCartItem;
    await change(menuItemId).catch(() => null);
    setBusyId(null);
  };

  const handleClear = async () => {
    await clearCart().catch(() => null);
    setConfirmClear(false);
  };

  const handlePlaceOrder = async () => {
    if (!addressId) return;
    const order = await placeOrder(addressId, paymentMethod).catch(() => null);
    if (order) {
      setPlacedOrder(order);
    }
  };

  if (placedOrder) {
    return (
      <div className="space-y-2 p-6">
        <h1 className="text-2xl font-bold">Order placed</h1>
        <p className="text-gray-700">
          Order #{placedOrder.id}, total ₹{placedOrder.totalAmount}
        </p>
        {paidId === placedOrder.id ? (
          <p className="text-sm font-semibold text-green-600">
            Payment successful
          </p>
        ) : (
          <p className="text-sm text-gray-500">Payment is pending</p>
        )}
        {paymentMethod === "razorpay" && paidId !== placedOrder.id && (
          <button
            onClick={() => pay(placedOrder.id)}
            disabled={payingId !== null}
            className="rounded-lg bg-[#E23744] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {payingId ? "Opening payment..." : "Pay now"}
          </button>
        )}
        {paymentMethod === "stripe" && (
          <button
            onClick={() => payWithStripe(placedOrder.id)}
            disabled={stripePayingId !== null}
            className="rounded-lg bg-[#E23744] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {stripePayingId ? "Opening payment..." : "Pay now"}
          </button>
        )}
        {payError && <p className="text-sm text-red-500">{payError}</p>}
        {stripeError && <p className="text-sm text-red-500">{stripeError}</p>}
        <Link
          to="/orders"
          className="block text-sm text-[#E23744] hover:underline"
        >
          View my orders
        </Link>
        <Link to="/" className="text-sm text-[#E23744] hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  if (loading && !cart) {
    return <p className="p-6 text-gray-500">Loading cart...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error.message}</p>;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="space-y-2 p-6">
        <p className="text-gray-500">Your cart is empty</p>
        <Link to="/" className="text-sm text-[#E23744] hover:underline">
          Find restaurants
        </Link>
      </div>
    );
  }

  const restaurant = cart.items[0].restaurant;

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-2xl space-y-4">
        <Link to="/" className="text-sm text-[#E23744] hover:underline">
          Back to Home
        </Link>

        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Your cart</h1>
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="text-sm font-semibold text-red-500 hover:underline"
          >
            Clear cart
          </button>
        </div>

        <Link
          to={`/restaurants/${restaurant.id}`}
          className="font-semibold hover:underline"
        >
          {restaurant.name}
        </Link>

        {addError && <p className="text-red-500">{addError.message}</p>}

        {clearError && <p className="text-red-500">{clearError.message}</p>}

        {decreaseError && (
          <p className="text-red-500">{decreaseError.message}</p>
        )}

        <ul className="divide-y divide-gray-100 rounded-lg bg-white shadow-sm">
          {cart.items.map((cartItem) => (
            <li key={cartItem.id} className="flex items-center gap-4 p-4">
              {cartItem.menuItem.image && (
                <img
                  src={cartItem.menuItem.image}
                  alt={cartItem.menuItem.name}
                  className="h-16 w-16 shrink-0 rounded-lg object-cover"
                />
              )}
              <div className="flex-1 space-y-1">
                <h3 className="font-semibold">{cartItem.menuItem.name}</h3>
                <p className="text-sm text-gray-500">
                  ₹{cartItem.menuItem.price} x {cartItem.quantity}
                </p>
                {!cartItem.menuItem.isAvailable && (
                  <p className="text-sm text-red-500">Sold out</p>
                )}
              </div>
              <div className="flex shrink-0 flex-col items-end gap-2">
                <div className="flex items-center rounded-lg border border-[#E23744] text-[#E23744]">
                  <button
                    type="button"
                    onClick={() => changeQuantity(cartItem.menuItem.id, false)}
                    disabled={busyId === cartItem.menuItem.id}
                    className="px-3 py-1 font-bold hover:bg-red-50 disabled:cursor-not-allowed disabled:text-gray-400"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-sm font-semibold">
                    {cartItem.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => changeQuantity(cartItem.menuItem.id, true)}
                    disabled={
                      busyId === cartItem.menuItem.id ||
                      !cartItem.menuItem.isAvailable
                    }
                    className="px-3 py-1 font-bold hover:bg-red-50 disabled:cursor-not-allowed disabled:text-gray-400"
                  >
                    +
                  </button>
                </div>
                <p className="font-semibold">
                  ₹{cartItem.menuItem.price * cartItem.quantity}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex justify-between rounded-lg bg-white p-4 shadow-sm">
          <span className="font-semibold">
            Subtotal ({cart.cartLength} items)
          </span>
          <span className="font-bold">₹{cart.subtotal}</span>
        </div>

        <SelectAddress selectedId={addressId} onSelect={setAddressId} />

        <div className="space-y-2 rounded-lg bg-white p-4 shadow-sm">
          <h2 className="font-semibold">Payment method</h2>
          {["razorpay", "stripe"].map((method) => (
            <label
              key={method}
              className="flex cursor-pointer items-center gap-2 capitalize"
            >
              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === method}
                onChange={() => setPaymentMethod(method)}
                className="accent-[#E23744]"
              />
              {method}
            </label>
          ))}
        </div>

        {placeError && <p className="text-red-500">{placeError.message}</p>}

        <button
          type="button"
          onClick={handlePlaceOrder}
          disabled={!addressId || placing}
          className="w-full rounded-lg bg-[#E23744] py-3 font-semibold text-white hover:bg-[#d32f3a] disabled:cursor-not-allowed disabled:bg-gray-200"
        >
          {placing ? "Placing order..." : "Place order"}
        </button>
        {!addressId && (
          <p className="text-center text-sm text-gray-500">
            Select a delivery address first
          </p>
        )}
      </div>

      <ConfirmModal
        open={confirmClear}
        title="Clear cart"
        message={`Remove all items from ${restaurant.name}?`}
        confirmText="Clear"
        loading={clearing}
        onConfirm={handleClear}
        onCancel={() => setConfirmClear(false)}
      />
    </div>
  );
};

export default CartPage;
