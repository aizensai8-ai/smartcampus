import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

import {
  initialAddresses,
  initialCart,
  initialOrders,
  initialSession,
  products as fallbackProducts,
} from "@/data/mock-commerce";
import { apiFetch, setToken } from "@/lib/api";
import type {
  AdminOrder,
  Address,
  CartItem,
  ContactFormData,
  Order,
  Product,
  SupportMessage,
  UserSession,
} from "@/types/commerce";

interface CommerceContextValue {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  addresses: Address[];
  session: UserSession;
  cartCount: number;
  subtotal: number;
  isHydrating: boolean;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  updateCartQuantity: (productId: string, quantity: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  login: (payload: { email: string; password: string }) => Promise<void>;
  logout: () => void;
  signup: (payload: {
    name: string;
    email: string;
    password: string;
  }) => Promise<void>;
  addAddress: (address: Omit<Address, "id" | "isDefault">) => Promise<void>;
  updateAddress: (addressId: string, patch: Omit<Address, "id">) => Promise<void>;
  setDefaultAddress: (addressId: string) => Promise<void>;
  deleteAddress: (addressId: string) => Promise<void>;
  placeOrder: (payload: {
    addressId: string;
    contactNumber: string;
    paymentMethod: string;
  }) => Promise<string | null>;
  cancelOrder: (orderId: string) => Promise<void>;
  submitContact: (payload: ContactFormData) => Promise<string>;
  getSupportMessages: () => Promise<SupportMessage[]>;
  getAdminOrders: () => Promise<AdminOrder[]>;
  updateAdminOrderStatus: (
    orderId: string,
    status: AdminOrder["status"],
  ) => Promise<AdminOrder>;
  getAdminProducts: () => Promise<Product[]>;
  createAdminProduct: (payload: Product) => Promise<Product>;
  updateAdminProduct: (productId: string, payload: Product) => Promise<Product>;
  deleteAdminProduct: (productId: string) => Promise<void>;
}

const CommerceContext = createContext<CommerceContextValue | null>(null);
const ADMIN_EMAIL = "jinkazamaxui@gmail.com";

function enrichSession<T extends UserSession>(user: T): UserSession {
  return {
    ...user,
    role:
      user.email?.toLowerCase() === ADMIN_EMAIL
        ? "admin"
        : (user.role ?? "user"),
  };
}

export function CommerceProvider({ children }: PropsWithChildren) {
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const [cart, setCart] = useState<CartItem[]>(initialCart);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const [session, setSession] = useState<UserSession>(initialSession);
  const [isHydrating, setIsHydrating] = useState(true);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = products.find((entry) => entry.id === item.productId);
        return sum + (product?.price ?? 0) * item.quantity;
      }, 0),
    [cart, products],
  );

  const syncCart = async (items: CartItem[]) => {
    if (!session.isAuthenticated) {
      return;
    }
    const data = await apiFetch("/cart", {
      method: "PUT",
      body: JSON.stringify({ items }),
    });
    setCart(data.cart);
  };

  useEffect(() => {
    const hydrate = async () => {
      try {
        const productData = await apiFetch("/products");
        setProducts(productData.products);
      } catch {
        setProducts(fallbackProducts);
      }

      try {
        const me = await apiFetch("/auth/me");
        setSession(enrichSession({
          ...me.user,
          isAuthenticated: true,
        }));
        const [cartData, orderData, addressData] = await Promise.all([
          apiFetch("/cart"),
          apiFetch("/orders"),
          apiFetch("/addresses"),
        ]);
        setCart(cartData.cart);
        setOrders(orderData.orders);
        setAddresses(addressData.addresses);
      } catch {
        setSession(initialSession);
      } finally {
        setIsHydrating(false);
      }
    };

    void hydrate();
  }, []);

  const addToCart = async (productId: string, quantity = 1) => {
    const nextCart = (() => {
      const existing = cart.find((item) => item.productId === productId);
      if (existing) {
        return cart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...cart, { productId, quantity }];
    })();

    setCart(nextCart);
    await syncCart(nextCart);
  };

  const updateCartQuantity = async (productId: string, quantity: number) => {
    const nextCart =
      quantity <= 0
        ? cart.filter((item) => item.productId !== productId)
        : cart.map((item) =>
            item.productId === productId ? { ...item, quantity } : item,
          );
    setCart(nextCart);
    await syncCart(nextCart);
  };

  const removeFromCart = async (productId: string) => {
    const nextCart = cart.filter((item) => item.productId !== productId);
    setCart(nextCart);
    await syncCart(nextCart);
  };

  const hydratePrivateData = async () => {
    const [cartData, orderData, addressData] = await Promise.all([
      apiFetch("/cart"),
      apiFetch("/orders"),
      apiFetch("/addresses"),
    ]);
    setCart(cartData.cart);
    setOrders(orderData.orders);
    setAddresses(addressData.addresses);
  };

  const login = async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) => {
    const data = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    setToken(data.token);
    setSession(enrichSession({ ...data.user, isAuthenticated: true }));
    await hydratePrivateData();
  };

  const logout = () => {
    setToken(null);
    setSession(initialSession);
    setCart(initialCart);
    setOrders(initialOrders);
    setAddresses(initialAddresses);
  };

  const signup = async ({
    name,
    email,
    password,
  }: {
    name: string;
    email: string;
    password: string;
  }) => {
    const data = await apiFetch("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    setToken(data.token);
    setSession(enrichSession({ ...data.user, isAuthenticated: true }));
    setCart([]);
    setOrders([]);
    setAddresses([]);
  };

  const addAddress = async (address: Omit<Address, "id" | "isDefault">) => {
    if (!session.isAuthenticated) {
      throw new Error("Please log in to manage addresses.");
    }
    const data = await apiFetch("/addresses", {
      method: "POST",
      body: JSON.stringify(address),
    });
    setAddresses(data.addresses);
  };

  const updateAddress = async (addressId: string, patch: Omit<Address, "id">) => {
    if (!session.isAuthenticated) {
      throw new Error("Please log in to manage addresses.");
    }
    const data = await apiFetch(`/addresses/${addressId}`, {
      method: "PUT",
      body: JSON.stringify(patch),
    });
    setAddresses(data.addresses);
  };

  const setDefaultAddress = async (addressId: string) => {
    if (!session.isAuthenticated) {
      throw new Error("Please log in to manage addresses.");
    }
    const data = await apiFetch(`/addresses/${addressId}/default`, {
      method: "POST",
    });
    setAddresses(data.addresses);
  };

  const deleteAddress = async (addressId: string) => {
    if (!session.isAuthenticated) {
      throw new Error("Please log in to manage addresses.");
    }
    const data = await apiFetch(`/addresses/${addressId}`, {
      method: "DELETE",
    });
    setAddresses(data.addresses);
  };

  const placeOrder = async ({
    addressId,
    contactNumber,
    paymentMethod,
  }: {
    addressId: string;
    contactNumber: string;
    paymentMethod: string;
  }) => {
    if (!session.isAuthenticated) {
      throw new Error("Please log in before checkout.");
    }
    const data = await apiFetch("/orders/checkout", {
      method: "POST",
      body: JSON.stringify({ addressId, contactNumber, paymentMethod }),
    });
    setOrders(data.orders);
    setCart(data.cart);
    return data.order.id;
  };

  const cancelOrder = async (orderId: string) => {
    if (!session.isAuthenticated) {
      throw new Error("Please log in to manage orders.");
    }
    const data = await apiFetch(`/orders/${orderId}/cancel`, {
      method: "POST",
    });
    setOrders(data.orders);
  };

  const submitContact = async (payload: ContactFormData) => {
    const data = await apiFetch("/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return data.message;
  };

  const getSupportMessages = async () => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch("/admin/contact-messages");
    return data.messages as SupportMessage[];
  };

  const getAdminOrders = async () => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch("/admin/orders");
    return data.orders as AdminOrder[];
  };

  const updateAdminOrderStatus = async (
    orderId: string,
    status: AdminOrder["status"],
  ) => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch(`/admin/orders/${orderId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    return data.order as AdminOrder;
  };

  const getAdminProducts = async () => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch("/admin/products");
    return data.products as Product[];
  };

  const createAdminProduct = async (payload: Product) => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch("/admin/products", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const created = data.product as Product;
    setProducts((current) => [...current, created]);
    return created;
  };

  const updateAdminProduct = async (productId: string, payload: Product) => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch(`/admin/products/${productId}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    const updated = data.product as Product;
    setProducts((current) =>
      current.map((entry) => (entry.id === productId ? updated : entry)),
    );
    return updated;
  };

  const deleteAdminProduct = async (productId: string) => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    await apiFetch(`/admin/products/${productId}`, {
      method: "DELETE",
    });
    setProducts((current) => current.filter((entry) => entry.id !== productId));
  };

  const value = useMemo(
    () => ({
      products,
      cart,
      orders,
      addresses,
      session,
      cartCount,
      subtotal,
      isHydrating,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      login,
      logout,
      signup,
      addAddress,
      updateAddress,
      setDefaultAddress,
      deleteAddress,
      placeOrder,
      cancelOrder,
      submitContact,
      getSupportMessages,
      getAdminOrders,
      updateAdminOrderStatus,
      getAdminProducts,
      createAdminProduct,
      updateAdminProduct,
      deleteAdminProduct,
    }),
    [addresses, cart, cartCount, isHydrating, orders, products, session, subtotal],
  );

  return (
    <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>
  );
}

export function useCommerce() {
  const context = useContext(CommerceContext);
  if (!context) {
    throw new Error("useCommerce must be used within CommerceProvider");
  }
  return context;
}
