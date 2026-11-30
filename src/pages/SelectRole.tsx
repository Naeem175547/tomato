import axios from "axios";
import { useState } from "react";
import { authService } from "../config.ts";
import type { AddRoleResponse, Role, User } from "../types.ts";
import { errorMessage } from "../utils/errorMessage.ts";

const roles: Role[] = ["customer", "rider", "seller"];

interface Props {
  onRoleAdded: (user: User) => void;
}

const SelectRole = ({ onRoleAdded }: Props) => {
  const [role, setRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addRole = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.put<AddRoleResponse>(
        `${authService}/api/auth/add-role`,
        { role },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      localStorage.setItem("token", data.token);
      onRoleAdded(data.user);
    } catch (err) {
      setError(errorMessage(err, "Could not save role"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-sm space-y-6">
        <h1 className="text-center text-2xl font-bold">Choose your role</h1>

        <div className="space-y-4">
          {roles.map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`w-full rounded-xl border px-4 py-3 text-sm font-medium capitalize transition ${
                role === r
                  ? "border-[#E23744] bg-[#E23744] text-white"
                  : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              Continue as {r}
            </button>
          ))}
        </div>

        <button
          onClick={addRole}
          disabled={!role || loading}
          className="w-full rounded-xl bg-[#E23744] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#d32f3a] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
        >
          {loading ? "Saving..." : "Next"}
        </button>

        {error && <p className="text-center text-sm text-red-500">{error}</p>}
      </div>
    </div>
  );
};

export default SelectRole;
