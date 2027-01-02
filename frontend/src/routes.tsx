import type { ReactNode } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Account from "./pages/Account.tsx";
import CartPage from "./cart/CartPage.tsx";
import Home from "./pages/Home.tsx";
import Login from "./pages/Login.tsx";
import MenuItems from "./menu-item/MenuItems.tsx";
import MyOrders from "./order/MyOrders.tsx";
import PaymentSuccess from "./order/PaymentSuccess.tsx";
import RestaurantOrders from "./order/RestaurantOrders.tsx";
import AddRestaurant from "./restaurant/AddRestaurant.tsx";
import MyRestaurants from "./restaurant/MyRestaurants.tsx";
import RestaurantPage from "./restaurant/RestaurantPage.tsx";
import RiderPage from "./rider/RiderPage.tsx";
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
  setUser: (user: User | null) => void;
}

const AppRoutes = ({ user, setUser }: Props) => {
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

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

      <Route
        path="/account"
        element={
          <ProtectedRoute user={user}>
            {user && <Account user={user} onLogout={logout} />}
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-restaurants"
        element={
          <ProtectedRoute user={user}>
            <MyRestaurants />
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-restaurant"
        element={
          <ProtectedRoute user={user}>
            <AddRestaurant />
          </ProtectedRoute>
        }
      />

      <Route
        path="/restaurants/:restaurantId"
        element={
          <ProtectedRoute user={user}>
            <RestaurantPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/restaurants/:restaurantId/menu"
        element={
          <ProtectedRoute user={user}>
            <MenuItems />
          </ProtectedRoute>
        }
      />

      <Route
        path="/cart"
        element={
          <ProtectedRoute user={user}>
            <CartPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/orders"
        element={
          <ProtectedRoute user={user}>
            <MyOrders />
          </ProtectedRoute>
        }
      />

      <Route
        path="/payment-success"
        element={
          <ProtectedRoute user={user}>
            <PaymentSuccess />
          </ProtectedRoute>
        }
      />

      <Route
        path="/restaurants/:restaurantId/orders"
        element={
          <ProtectedRoute user={user}>
            <RestaurantOrders />
          </ProtectedRoute>
        }
      />

      <Route
        path="/rider"
        element={
          <ProtectedRoute user={user}>
            <RiderPage />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
