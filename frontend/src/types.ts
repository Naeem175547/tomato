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

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: number;
  restaurantId: number;
  restaurantName: string;
  totalAmount: number;
  orderStatus: string;
  paymentStatus: string;
  paymentMethod: string;
  createdAt: string;
  items: OrderItem[];
}

export interface SellerOrder extends Order {
  formattedAddress: string;
  mobile: string;
}

export interface Rider {
  id: number;
  userId: number;
  picture: string | null;
  phone: string;
  aadharNumber: string;
  drivingLicenseNumber: string;
  isVerified: boolean;
  isAvailable: boolean;
  latitude: number | null;
  longitude: number | null;
  lastActiveAt: string | null;
}

export interface RiderOrder extends Order {
  formattedAddress: string;
  mobile: string;
  latitude: number;
  longitude: number;
  riderAmount: number;
}

export interface OrderAvailable {
  orderId: number;
  restaurantId: number;
  distanceKm: number;
}

export interface CreatePaymentResponse {
  razorpayOrderId: string;
  amount: number;
  currency: string;
  key: string;
}

export interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  order_id: string;
  name: string;
  handler: (response: RazorpayResponse) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayInstance {
  open: () => void;
  on: (
    event: "payment.failed",
    callback: (response: { error: { description: string } }) => void,
  ) => void;
}

export type RazorpayCheckout = new (
  options: RazorpayOptions,
) => RazorpayInstance;

declare global {
  interface Window {
    Razorpay?: RazorpayCheckout;
  }
}
