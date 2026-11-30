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
    <div>
      <h1>Choose your role</h1>
      {roles.map((r) => (
        <button
          key={r}
          onClick={() => setRole(r)}
          style={{ fontWeight: role === r ? "bold" : "normal" }}
        >
          Continue as {r}
        </button>
      ))}
      <button onClick={addRole} disabled={!role || loading}>
        {loading ? "Saving..." : "Next"}
      </button>
      {error && <p>{error}</p>}
    </div>
  );
};

export default SelectRole;
