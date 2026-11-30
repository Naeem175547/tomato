import type { ReactNode } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home.tsx";
import Login from "./pages/Login.tsx";
import SelectRole from "./pages/SelectRole.tsx";
import type { User } from "./types.ts";

interface GuardProps {
  user: User | null;
  children: ReactNode;
}

const PublicRoute = ({ user, children }: GuardProps) => {
  return user ? <Navigate to="/" replace /> : children;
};

const ProtectedRoute = ({ user, children }: GuardProps) => {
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

  return children;
};

interface Props {
  user: User | null;
  setUser: (user: User) => void;
}

const AppRoutes = ({ user, setUser }: Props) => {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute user={user}>
            <Login onLogin={setUser} />
          </PublicRoute>
        }
      />

      <Route
        path="/select-role"
        element={
          <ProtectedRoute user={user}>
            <SelectRole onRoleAdded={setUser} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/"
        element={
          <ProtectedRoute user={user}>
            {user && <Home user={user} />}
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
