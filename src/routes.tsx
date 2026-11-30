import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home.tsx";
import Login from "./pages/Login.tsx";
import SelectRole from "./pages/SelectRole.tsx";
import type { User } from "./types.ts";

interface GuardProps {
  user: User | null;
}

const PublicRoute = ({ user }: GuardProps) => {
  return user ? <Navigate to="/" replace /> : <Outlet />;
};

const ProtectedRoute = ({ user }: GuardProps) => {
  const { pathname } = useLocation();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!user.role && pathname !== "/select-role") {
    return <Navigate to="/select-role" replace />;
  }

  if (user.role && pathname === "/select-role") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

interface Props {
  user: User | null;
  setUser: (user: User) => void;
}

const AppRoutes = ({ user, setUser }: Props) => {
  return (
    <Routes>
      <Route element={<PublicRoute user={user} />}>
        <Route path="/login" element={<Login onLogin={setUser} />} />
      </Route>

      <Route element={<ProtectedRoute user={user} />}>
        <Route path="/" element={user && <Home user={user} />} />
        <Route
          path="/select-role"
          element={<SelectRole onRoleAdded={setUser} />}
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
