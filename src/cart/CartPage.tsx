import { Link } from "react-router-dom";
import { useMyCart } from "./hooks/useMyCart.ts";

const CartPage = () => {
  const { cart, loading, error } = useMyCart();

  if (loading) {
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

        <h1 className="text-2xl font-bold">Your cart</h1>

        <Link
          to={`/restaurants/${restaurant.id}`}
          className="font-semibold hover:underline"
        >
          {restaurant.name}
        </Link>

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
              <p className="font-semibold">
                ₹{cartItem.menuItem.price * cartItem.quantity}
              </p>
            </li>
          ))}
        </ul>

        <div className="flex justify-between rounded-lg bg-white p-4 shadow-sm">
          <span className="font-semibold">
            Subtotal ({cart.cartLength} items)
          </span>
          <span className="font-bold">₹{cart.subtotal}</span>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
