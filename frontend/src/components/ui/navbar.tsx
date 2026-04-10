"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  LogOut,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useCommerce } from "@/context/commerce-context";

const primaryLinks = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/products" },
  { label: "Orders", to: "/orders" },
  { label: "Support", to: "/contact" },
];

const linkClassName = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition ${isActive ? "text-rose-500" : "text-gray-900 hover:text-rose-500 dark:text-gray-100"}`;

const Navbar = () => {
  const navigate = useNavigate();
  const { cartCount, logout, session } = useCommerce();
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const closeOnOutside = (event: MouseEvent) => {
      if (!profileRef.current?.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    window.addEventListener("mousedown", closeOnOutside);
    return () => window.removeEventListener("mousedown", closeOnOutside);
  }, []);

  const toggleMenu = () => setIsOpen((current) => !current);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchTerm.trim();
    navigate(query ? `/products?q=${encodeURIComponent(query)}` : "/products");
    setIsOpen(false);
  };

  return (
    <div className="sticky top-0 z-40 w-full px-4 py-4">
      <div className="flex w-full items-center gap-4 px-1 py-1">
        <Link to="/" className="flex items-center gap-3">
          <motion.div
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-r from-[#FF9966] to-[#FF5E62] font-bold text-white shadow-lg shadow-rose-200/50"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            whileHover={{ rotate: 8 }}
            transition={{ duration: 0.3 }}
          >
            D
          </motion.div>
          <div className="hidden sm:block">
            <p className="bg-gradient-to-r from-white via-white to-rose-200 bg-clip-text text-[1.02rem] font-black tracking-[-0.04em] text-transparent drop-shadow-[0_0_18px_rgba(255,120,120,0.2)]">
              D-Kaido
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {primaryLinks.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClassName}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <form
          onSubmit={handleSearchSubmit}
          className="hidden flex-1 items-center gap-2 rounded-full bg-white/10 px-3 py-2 shadow-[0_18px_44px_-26px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-xl md:flex"
        >
          <Search className="ml-2 size-4 text-muted-foreground" />
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search for products, brands and more..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
          >
            <Search className="size-4" />
            Search
          </button>
        </form>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          <NavLink
            to="/cart"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black shadow-[0_18px_40px_-24px_rgba(0,0,0,0.7)] transition hover:bg-neutral-100"
          >
            <ShoppingBag className="size-4" />
            Cart
            <span className="rounded-full bg-black/10 px-2 py-0.5 text-xs">
              {cartCount}
            </span>
          </NavLink>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setIsProfileOpen((current) => !current)}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-sm shadow-[0_18px_40px_-24px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur transition hover:bg-white/14"
            >
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-orange-400 text-white">
                <User className="size-4" />
              </span>
              <span className="hidden xl:block">
                {session.isAuthenticated ? session.name : "Guest"}
              </span>
              <ChevronDown className="size-4 text-muted-foreground" />
            </button>

            <AnimatePresence>
              {isProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-[calc(100%+0.75rem)] min-w-60 rounded-[1.6rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.04))] p-2 shadow-[0_28px_80px_-28px_rgba(0,0,0,0.65)] backdrop-blur-2xl ring-1 ring-white/10"
                >
                  {session.isAuthenticated ? (
                    <>
                      <div className="rounded-[1.2rem] bg-white/4 px-3 py-3">
                        <p className="text-sm font-semibold">{session.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{session.email}</p>
                      </div>
                      <Link
                        to="/orders"
                        className="mt-2 block rounded-[1rem] px-3 py-2 text-sm transition hover:bg-white/8"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        My Orders
                      </Link>
                      {session.role === "admin" ? (
                        <>
                          <Link
                            to="/admin/messages"
                            className="block rounded-[1rem] px-3 py-2 text-sm transition hover:bg-white/8"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            Admin Inbox
                          </Link>
                        <Link
                          to="/admin/orders"
                          className="block rounded-[1rem] px-3 py-2 text-sm transition hover:bg-white/8"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          Admin Orders
                        </Link>
                        <Link
                          to="/admin/products"
                          className="block rounded-[1rem] px-3 py-2 text-sm transition hover:bg-white/8"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          Admin Products
                        </Link>
                      </>
                    ) : null}
                      <Link
                        to="/account/addresses"
                        className="block rounded-[1rem] px-3 py-2 text-sm transition hover:bg-white/8"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        Addresses
                      </Link>
                      <button
                        type="button"
                        className="flex w-full items-center gap-2 rounded-[1rem] px-3 py-2 text-left text-sm transition hover:bg-white/8"
                        onClick={() => {
                          logout();
                          setIsProfileOpen(false);
                        }}
                      >
                        <LogOut className="size-4" />
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="rounded-[1.2rem] bg-white/4 px-3 py-3">
                        <p className="text-sm font-semibold">Guest</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Sign in to save your cart, addresses, and orders.
                        </p>
                      </div>
                      <div className="mt-3 grid gap-2">
                        <Link
                          to="/login"
                          className="inline-flex items-center justify-center rounded-[1rem] bg-gradient-to-r from-rose-500 to-orange-400 px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          Login
                        </Link>
                        <Link
                          to="/signup"
                          className="inline-flex items-center justify-center rounded-[1rem] bg-white/6 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                          onClick={() => setIsProfileOpen(false)}
                        >
                          Sign Up
                        </Link>
                      </div>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <motion.button
          className="ml-auto flex items-center md:hidden"
          onClick={toggleMenu}
          whileTap={{ scale: 0.92 }}
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6 text-gray-900 dark:text-gray-100" />
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-white px-6 pt-24 dark:bg-black md:hidden"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <motion.button
              className="absolute right-6 top-6 p-2"
              onClick={toggleMenu}
              whileTap={{ scale: 0.9 }}
            >
              <X className="h-6 w-6 text-gray-900 dark:text-gray-100" />
            </motion.button>

            <form
              onSubmit={handleSearchSubmit}
              className="mb-8 flex items-center gap-2 rounded-[1.5rem] bg-neutral-50 p-2 shadow-[0_18px_44px_-26px_rgba(0,0,0,0.35)] dark:bg-neutral-950"
            >
              <Search className="ml-2 size-4 text-muted-foreground" />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search for products, brands and more..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white"
              >
                Go
              </button>
            </form>

            <div className="mb-8 rounded-[1.5rem] bg-neutral-50 px-4 py-4 shadow-[0_18px_44px_-26px_rgba(0,0,0,0.35)] dark:bg-neutral-950">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-orange-400 text-white">
                  <User className="size-4" />
                </span>
                <div>
                  <p className="font-medium">{session.isAuthenticated ? session.name : "Guest"}</p>
                  <p className="text-sm text-muted-foreground">
                    {session.isAuthenticated ? session.email : "Tap below to log in or sign up."}
                  </p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {session.isAuthenticated ? (
                  <>
                    {session.role === "admin" ? (
                      <>
                        <Link
                          to="/admin/messages"
                          onClick={toggleMenu}
                          className="inline-flex items-center justify-center rounded-full border border-neutral-200 px-5 py-3 text-base font-medium dark:border-neutral-800"
                        >
                          Inbox
                        </Link>
                        <Link
                          to="/admin/orders"
                          onClick={toggleMenu}
                          className="inline-flex items-center justify-center rounded-full border border-neutral-200 px-5 py-3 text-base font-medium dark:border-neutral-800"
                        >
                          Orders
                        </Link>
                        <Link
                          to="/admin/products"
                          onClick={toggleMenu}
                          className="inline-flex items-center justify-center rounded-full border border-neutral-200 px-5 py-3 text-base font-medium dark:border-neutral-800"
                        >
                          Products
                        </Link>
                      </>
                    ) : null}
                    <Link
                      to="/orders"
                      onClick={toggleMenu}
                      className="inline-flex items-center justify-center rounded-full border border-neutral-200 px-5 py-3 text-base font-medium dark:border-neutral-800"
                    >
                      Orders
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        toggleMenu();
                      }}
                      className="inline-flex items-center justify-center rounded-full border border-neutral-200 px-5 py-3 text-base font-medium dark:border-neutral-800"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={toggleMenu}
                      className="inline-flex items-center justify-center rounded-full border border-neutral-200 px-5 py-3 text-base font-medium dark:border-neutral-800"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={toggleMenu}
                      className="inline-flex items-center justify-center rounded-full border border-neutral-200 px-5 py-3 text-base font-medium dark:border-neutral-800"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-col space-y-6">
              {primaryLinks.map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 + 0.1 }}
                >
                  <NavLink
                    to={item.to}
                    className="text-base font-medium text-gray-900 dark:text-gray-100"
                    onClick={toggleMenu}
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}

              <Link
                to="/cart"
                onClick={toggleMenu}
                className="inline-flex items-center justify-center rounded-full bg-black px-5 py-3 text-base text-white dark:bg-white dark:text-black"
              >
                View cart ({cartCount})
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { Navbar };
