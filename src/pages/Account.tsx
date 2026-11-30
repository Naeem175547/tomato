import type { User } from "../types.ts";

interface Props {
  user: User;
  onLogout: () => void;
}

const Account = ({ user, onLogout }: Props) => {
  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>Role: {user.role}</p>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
};

export default Account;
