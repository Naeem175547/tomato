export type Role = "customer" | "rider" | "seller" | "admin";

export interface User {
  id: number;
  name: string;
  email: string;
  image: string;
  role: Role | null;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: User;
}

export interface AddRoleResponse {
  token: string;
  user: User;
}

export interface Restaurant {
  id: number;
  name: string;
  phone: string;
  description: string | null;
  formattedAddress: string | null;
  image: string | null;
  isOpen: boolean;
  isVerified: boolean;
  distanceKm?: number | null;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string | null;
  price: number;
  image: string | null;
  isAvailable: boolean;
}

export interface CartItem {
  id: number;
  quantity: number;
  menuItem: MenuItem;
  restaurant: {
    id: number;
    name: string;
  };
}

export interface MyCart {
  items: CartItem[];
  subtotal: number;
  cartLength: number;
}

export interface Address {
  id: number;
  mobile: string;
  formattedAddress: string;
  latitude: number;
  longitude: number;
}
