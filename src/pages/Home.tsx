import { Link } from "react-router-dom";
import type { User } from "../types.ts";

interface Props {
  user: User;
}

const Home = ({ user }: Props) => {
  return (
    <div>
      <h2>Welcome {user.name}</h2>
      <p>{user.email}</p>
      <p>Role: {user.role}</p>
      <Link to="/account">Account</Link>
    </div>
  );
};

export default Home;
