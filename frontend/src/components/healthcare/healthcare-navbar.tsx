"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  Search,
  Stethoscope,
  TimerReset,
  X,
  CalendarHeart,
  BadgeInfo,
  PhoneCall,
  LogOut,
  User,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useHealthcare } from "@/context/healthcare-context";

const primaryLinks = [
  { label: "Home", to: "/" },
  { label: "Find Care", to: "/providers" },
  { label: "Appointments", to: "/appointments" },
  { label: "Announcements", to: "/announcements" },
  { label: "Support", to: "/support" },
];

const linkClassName = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition ${
    isActive ? "text-cyan-300" : "text-slate-200/80 hover:text-cyan-300"
  }`;

export function HealthcareNavbar() {
  const navigate = useNavigate();
  const { appointments, logout, session } = useHealthcare();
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

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchTerm.trim();
    navigate(query ? `/providers?q=${encodeURIComponent(query)}` : "/providers");
    setIsOpen(false);
  };

  return (
    <div className="sticky top-0 z-40 w-full px-4 py-3">
      <div className="relative mx-auto flex w-full max-w-[min(1600px,calc(100vw-1rem))] items-center gap-4">
        <Link to="/" className="flex items-center gap-3">
          <motion.div
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 via-blue-400 to-emerald-300 font-bold text-slate-950 shadow-lg shadow-cyan-500/25 ring-1 ring-white/20"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            whileHover={{ rotate: 8 }}
            transition={{ duration: 0.3 }}
          >
            H
          </motion.div>
          <div className="hidden sm:block">
            <p className="bg-gradient-to-r from-white via-cyan-100 to-sky-200 bg-clip-text text-[1.02rem] font-black tracking-[-0.04em] text-transparent">
              D-Kaido Health
            </p>
            <p className="text-[0.7rem] uppercase tracking-[0.26em] text-cyan-200/70">
              Appointment portal
            </p>
          </div>
        </Link>

        <nav className="relative hidden items-center gap-6 xl:flex">
          {primaryLinks.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClassName}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <form
          onSubmit={handleSearchSubmit}
          className="relative hidden flex-1 items-center gap-2 rounded-full bg-white/8 px-3 py-2 shadow-[0_18px_44px_-26px_rgba(0,0,0,0.7)] ring-1 ring-white/8 backdrop-blur-xl md:flex"
        >
          <Search className="ml-2 size-4 text-cyan-200/60" />
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search doctor, specialty, or clinic..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            <Search className="size-4" />
            Search
          </button>
        </form>

        <div className="relative ml-auto hidden items-center gap-2 md:flex">
          <NavLink
            to="/appointments"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition hover:bg-cyan-50"
          >
            <CalendarHeart className="size-4" />
            Visits
            <span className="rounded-full bg-slate-950/10 px-2 py-0.5 text-xs">
              {appointments.length}
            </span>
          </NavLink>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setIsProfileOpen((current) => !current)}
              className="inline-flex items-center gap-2 rounded-full bg-[linear-gradient(180deg,rgba(11,16,33,0.95),rgba(18,24,41,0.8))] px-3 py-2 text-sm shadow-[0_18px_40px_-24px_rgba(0,0,0,0.7)] ring-1 ring-white/8 backdrop-blur-xl transition hover:bg-white/8"
            >
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-blue-400 text-slate-950">
                <User className="size-4" />
              </span>
              <span className="hidden xl:block">
                {session.isAuthenticated ? session.name : "Guest Patient"}
              </span>
              <ChevronDown className="size-4 text-slate-400" />
            </button>

            <AnimatePresence>
              {isProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute right-0 top-[calc(100%+0.75rem)] min-w-64 rounded-[1.6rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,36,0.96),rgba(2,6,23,0.92))] p-2 shadow-[0_28px_80px_-28px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
                >
                  {session.isAuthenticated ? (
                    <>
                      <div className="rounded-[1.2rem] bg-white/5 px-3 py-3">
                        <p className="text-sm font-semibold">{session.name}</p>
                        <p className="mt-1 text-xs text-slate-400">{session.email}</p>
                      </div>
                      <Link
                        to="/appointments"
                        className="mt-2 flex items-center gap-2 rounded-[1rem] px-3 py-2 text-sm transition hover:bg-white/8"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <TimerReset className="size-4" />
                        My appointments
                      </Link>
                      {session.role === "admin" ? (
                        <>
                          <Link
                            to="/admin/appointments"
                            className="flex items-center gap-2 rounded-[1rem] px-3 py-2 text-sm transition hover:bg-white/8"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <BadgeInfo className="size-4" />
                            Appointment desk
                          </Link>
                          <Link
                            to="/admin/providers"
                            className="flex items-center gap-2 rounded-[1rem] px-3 py-2 text-sm transition hover:bg-white/8"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <Stethoscope className="size-4" />
                            Provider studio
                          </Link>
                          <Link
                            to="/admin/support"
                            className="flex items-center gap-2 rounded-[1rem] px-3 py-2 text-sm transition hover:bg-white/8"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <PhoneCall className="size-4" />
                            Support inbox
                          </Link>
                        </>
                      ) : null}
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
                      <div className="rounded-[1.2rem] bg-white/5 px-3 py-3">
                        <p className="text-sm font-semibold">Guest Patient</p>
                        <p className="mt-1 text-xs text-slate-400">
                          Sign in to book appointments, save status, and access staff tools.
                        </p>
                      </div>
                      <div className="mt-3 grid gap-2">
                        <Link
                          to="/login"
                          className="inline-flex items-center justify-center rounded-[1rem] bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110"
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
          className="relative ml-auto flex items-center md:hidden"
          onClick={() => setIsOpen((current) => !current)}
          whileTap={{ scale: 0.92 }}
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6 text-white" />
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-slate-950/95 px-6 pt-24 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <motion.button
              className="absolute right-6 top-6 p-2"
              onClick={() => setIsOpen(false)}
              whileTap={{ scale: 0.9 }}
            >
              <X className="h-6 w-6 text-white" />
            </motion.button>

            <form
              onSubmit={handleSearchSubmit}
              className="mb-8 flex items-center gap-2 rounded-[1.5rem] border border-white/10 bg-white/5 p-2"
            >
              <Search className="ml-2 size-4 text-slate-400" />
              <input
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search doctor, specialty, or clinic..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950"
              >
                Go
              </button>
            </form>

            <div className="mb-8 rounded-[1.5rem] border border-white/10 bg-white/5 px-4 py-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-emerald-300 text-slate-950">
                  <User className="size-4" />
                </span>
                <div>
                  <p className="font-medium">{session.isAuthenticated ? session.name : "Guest Patient"}</p>
                  <p className="text-sm text-slate-400">
                    {session.isAuthenticated
                      ? session.email
                      : "Tap below to log in or create an account."}
                  </p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {session.isAuthenticated ? (
                  <>
                    {session.role === "admin" ? (
                      <>
                        <Link
                          to="/admin/appointments"
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-3 text-base font-medium"
                        >
                          Appointments
                        </Link>
                        <Link
                          to="/admin/providers"
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-3 text-base font-medium"
                        >
                          Providers
                        </Link>
                        <Link
                          to="/admin/support"
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-3 text-base font-medium"
                        >
                          Inbox
                        </Link>
                      </>
                    ) : null}
                    <Link
                      to="/appointments"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-3 text-base font-medium"
                    >
                      Visits
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      className="inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-3 text-base font-medium"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-3 text-base font-medium"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center justify-center rounded-full border border-white/10 px-5 py-3 text-base font-medium"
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
                    className="text-base font-medium text-white"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}

              <Link
                to="/providers"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-base text-slate-950"
              >
                Browse care
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
