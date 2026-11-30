import { BiLogOut } from "react-icons/bi";
import type { User } from "../types.ts";

interface Props {
  user: User;
  onLogout: () => void;
}

const Account = ({ user, onLogout }: Props) => {
  const firstLetter = user.name.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="mx-auto max-w-md rounded-lg bg-white shadow-sm">
        <div className="flex items-center gap-4 border-b border-gray-100 p-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E23744] text-xl font-semibold text-white">
            {firstLetter}
          </div>
          <div>
            <h2 className="text-lg font-semibold">{user.name}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
            <p className="text-xs capitalize text-gray-400">{user.role}</p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="flex w-full items-center gap-4 p-5 text-left hover:bg-gray-50"
        >
          <BiLogOut className="h-5 w-5 text-[#E23744]" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Account;
