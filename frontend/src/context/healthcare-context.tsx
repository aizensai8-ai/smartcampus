/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from "react";

import {
  announcements as fallbackAnnouncements,
  initialAppointments,
  initialSession,
  providers as fallbackProviders,
} from "@/data/mock-healthcare";
import { apiFetch, setToken } from "@/lib/api";
import type {
  AdminAppointment,
  Appointment,
  Announcement,
  HealthcareProvider,
  SupportFormData,
  SupportMessage,
  UserSession,
} from "@/types/healthcare";

interface HealthcareContextValue {
  providers: HealthcareProvider[];
  appointments: Appointment[];
  announcements: Announcement[];
  session: UserSession;
  isHydrating: boolean;
  login: (payload: { email: string; password: string }) => Promise<void>;
  logout: () => void;
  signup: (payload: {
    name: string;
    email: string;
    password: string;
    gender: "male" | "female";
  }) => Promise<void>;
  bookAppointment: (payload: {
    doctorId: string;
    doctorName: string;
    specialty: HealthcareProvider["specialty"];
    appointmentMode: "In-person" | "Telehealth";
    preferredDate: string;
    preferredSlot: string;
    symptoms: string;
    patientPhone: string;
  }) => Promise<string | null>;
  cancelAppointment: (appointmentId: string) => Promise<void>;
  submitSupport: (payload: SupportFormData) => Promise<string>;
  getSupportMessages: () => Promise<SupportMessage[]>;
  getAdminAppointments: () => Promise<AdminAppointment[]>;
  updateAdminAppointmentStatus: (
    appointmentId: string,
    status: AdminAppointment["status"],
  ) => Promise<AdminAppointment>;
  getAdminProviders: () => Promise<HealthcareProvider[]>;
  createAdminProvider: (payload: HealthcareProvider) => Promise<HealthcareProvider>;
  updateAdminProvider: (
    providerId: string,
    payload: Partial<HealthcareProvider>,
  ) => Promise<HealthcareProvider>;
  deleteAdminProvider: (providerId: string) => Promise<void>;
}

const HealthcareContext = createContext<HealthcareContextValue | null>(null);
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

export function HealthcareProvider({ children }: PropsWithChildren) {
  const [providers, setProviders] = useState<HealthcareProvider[]>(fallbackProviders);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [announcements, setAnnouncements] = useState<Announcement[]>(fallbackAnnouncements);
  const [session, setSession] = useState<UserSession>(initialSession);
  const [isHydrating, setIsHydrating] = useState(true);

  useEffect(() => {
    const hydrate = async () => {
      try {
        const providerData = await apiFetch("/providers");
        setProviders(providerData.providers);
      } catch {
        setProviders(fallbackProviders);
      }

      try {
        const announcementData = await apiFetch("/announcements");
        setAnnouncements(announcementData.announcements);
      } catch {
        setAnnouncements(fallbackAnnouncements);
      }

      try {
        const me = await apiFetch("/auth/me");
        setSession(
          enrichSession({
            ...me.user,
            isAuthenticated: true,
          }),
        );
        try {
          const appointmentData = await apiFetch("/appointments");
          setAppointments(appointmentData.appointments);
        } catch {
          setAppointments([]);
        }
      } catch {
        setSession(initialSession);
        setAppointments([]);
      } finally {
        setIsHydrating(false);
      }
    };

    void hydrate();
  }, []);

  const login = async ({ email, password }: { email: string; password: string }) => {
    const data = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    setToken(data.token);
    setSession(enrichSession({ ...data.user, isAuthenticated: true }));
    try {
      const appointmentData = await apiFetch("/appointments");
      setAppointments(appointmentData.appointments);
    } catch {
      setAppointments([]);
    }
  };

  const logout = () => {
    setToken(null);
    setSession(initialSession);
    setAppointments([]);
  };

  const signup = async ({
    name,
    email,
    password,
    gender,
  }: {
    name: string;
    email: string;
    password: string;
    gender: "male" | "female";
  }) => {
    const data = await apiFetch("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password, gender }),
    });
    setToken(data.token);
    setSession(enrichSession({ ...data.user, isAuthenticated: true }));
    setAppointments([]);
  };

  const bookAppointment = async (payload: {
    doctorId: string;
    doctorName: string;
    specialty: HealthcareProvider["specialty"];
    appointmentMode: "In-person" | "Telehealth";
    preferredDate: string;
    preferredSlot: string;
    symptoms: string;
    patientPhone: string;
  }) => {
    if (!session.isAuthenticated) {
      throw new Error("Please log in before booking an appointment.");
    }
    const data = await apiFetch("/appointments", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    setAppointments(data.appointments);
    return data.appointment.id;
  };

  const cancelAppointment = async (appointmentId: string) => {
    if (!session.isAuthenticated) {
      throw new Error("Please log in to manage appointments.");
    }
    const data = await apiFetch(`/appointments/${appointmentId}/cancel`, {
      method: "POST",
    });
    setAppointments(data.appointments);
  };

  const submitSupport = async (payload: SupportFormData) => {
    const data = await apiFetch("/support", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return data.message;
  };

  const getSupportMessages = async () => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch("/admin/support-messages");
    return data.messages as SupportMessage[];
  };

  const getAdminAppointments = async () => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch("/admin/appointments");
    return data.appointments as AdminAppointment[];
  };

  const updateAdminAppointmentStatus = async (
    appointmentId: string,
    status: AdminAppointment["status"],
  ) => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch(`/admin/appointments/${appointmentId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    return data.appointment as AdminAppointment;
  };

  const getAdminProviders = async () => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch("/admin/providers");
    return data.providers as HealthcareProvider[];
  };

  const createAdminProvider = async (payload: HealthcareProvider) => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch("/admin/providers", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const created = data.provider as HealthcareProvider;
    setProviders((current) => [...current, created]);
    return created;
  };

  const updateAdminProvider = async (
    providerId: string,
    payload: Partial<HealthcareProvider>,
  ) => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    const data = await apiFetch(`/admin/providers/${providerId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    const updated = data.provider as HealthcareProvider;
    setProviders((current) =>
      current.map((entry) => (entry.id === providerId ? updated : entry)),
    );
    return updated;
  };

  const deleteAdminProvider = async (providerId: string) => {
    if (!session.isAuthenticated || session.role !== "admin") {
      throw new Error("Admin access only.");
    }
    await apiFetch(`/admin/providers/${providerId}`, {
      method: "DELETE",
    });
    setProviders((current) => current.filter((entry) => entry.id !== providerId));
  };

  const value = {
    providers,
    appointments,
    announcements,
    session,
    isHydrating,
    login,
    logout,
    signup,
    bookAppointment,
    cancelAppointment,
    submitSupport,
    getSupportMessages,
    getAdminAppointments,
    updateAdminAppointmentStatus,
    getAdminProviders,
    createAdminProvider,
    updateAdminProvider,
    deleteAdminProvider,
  };

  return (
    <HealthcareContext.Provider value={value}>{children}</HealthcareContext.Provider>
  );
}

export function useHealthcare() {
  const context = useContext(HealthcareContext);
  if (!context) {
    throw new Error("useHealthcare must be used within HealthcareProvider");
  }
  return context;
}
