import { Link } from "react-router-dom";
import NearbyRestaurants from "../restaurant/NearbyRestaurants.tsx";
import type { User } from "../types.ts";

interface Props {
  user: User;
}

const Home = ({ user }: Props) => {
  return (
    <div className="min-h-screen space-y-6 bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-md space-y-4 rounded-lg bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-[#E23744]">Tomato</h1>

        <div>
          <h2 className="text-lg font-semibold">Welcome {user.name}</h2>
          <p className="text-sm text-gray-500">{user.email}</p>
          <p className="text-xs capitalize text-gray-400">{user.role}</p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/account"
            className="inline-block rounded-lg bg-[#E23744] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d32f3a]"
          >
            Account
          </Link>

          {user.role === "customer" && (
            <Link
              to="/cart"
              className="inline-block rounded-lg border border-[#E23744] px-4 py-2 text-sm font-semibold text-[#E23744] hover:bg-red-50"
            >
              Cart
            </Link>
          )}

          {user.role === "customer" && (
            <Link
              to="/orders"
              className="inline-block rounded-lg border border-[#E23744] px-4 py-2 text-sm font-semibold text-[#E23744] hover:bg-red-50"
            >
              My orders
            </Link>
          )}

          {user.role === "rider" && (
            <Link
              to="/rider"
              className="inline-block rounded-lg border border-[#E23744] px-4 py-2 text-sm font-semibold text-[#E23744] hover:bg-red-50"
            >
              Rider
            </Link>
          )}

          {user.role === "seller" && (
            <Link
              to="/my-restaurants"
              className="inline-block rounded-lg border border-[#E23744] px-4 py-2 text-sm font-semibold text-[#E23744] hover:bg-red-50"
            >
              My Restaurants
            </Link>
          )}
        </div>
      </div>

      {user.role === "customer" && (
        <div className="mx-auto max-w-4xl">
          <NearbyRestaurants />
        </div>
      )}
    </div>
  );
};

export default Home;
