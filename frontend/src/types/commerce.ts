export type Category =
  | "Electronics"
  | "Fashion"
  | "Groceries"
  | "Home"
  | "Beauty";

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: Category;
  brand: string;
  image: string;
  price: number;
  originalPrice: number;
  rating: number;
  ratingsCount: number;
  reviewsCount: number;
  shortDescription: string;
  description: string;
  specifications: string[];
  badge?: string;
  estimatedDeliveryDays: number;
  supportEmail: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Address {
  id: string;
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
  isDefault: boolean;
}

export type OrderStatus =
  | "Processing"
  | "Packed"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
  estimatedDelivery: string;
  placedAt: string;
  addressId: string;
  contactNumber: string;
  paymentMethod: string;
}

export interface UserSession {
  name: string;
  email: string;
  isAuthenticated: boolean;
  id?: string;
  role?: "user" | "admin";
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface SupportMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

export interface AdminOrder {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  total: number;
  placedAt: string;
  estimatedDelivery: string;
  itemCount: number;
  contactNumber: string;
  paymentMethod: string;
}
