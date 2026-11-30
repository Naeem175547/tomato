import { Link } from "react-router-dom";
import type { User } from "../types.ts";

interface Props {
  user: User;
}

const Home = ({ user }: Props) => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-md space-y-4 rounded-lg bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-[#E23744]">Tomato</h1>

        <div>
          <h2 className="text-lg font-semibold">Welcome {user.name}</h2>
          <p className="text-sm text-gray-500">{user.email}</p>
          <p className="text-xs capitalize text-gray-400">{user.role}</p>
        </div>

        <Link
          to="/account"
          className="inline-block rounded-lg bg-[#E23744] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d32f3a]"
        >
          Account
        </Link>
      </div>
    </div>
  );
};

export default Home;
