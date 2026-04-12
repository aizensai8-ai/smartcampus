/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState, type PropsWithChildren } from "react";

import {
  announcements as fallbackAnnouncements,
  courses as fallbackCourses,
  facilities as fallbackFacilities,
  initialSession,
} from "@/data/mock-campus";
import { apiFetch, setToken } from "@/lib/api";
import type {
  AdminAnnouncementPayload,
  AdminCoursePayload,
  AdminFacilityPayload,
  CampusAnnouncement,
  CampusCourse,
  CampusFacility,
  EventRegistration,
  EventRegistrationPayload,
  PublicUser,
  SupportFormData,
  SupportMessage,
  UserSession,
} from "@/types/campus";

interface CampusContextValue {
  announcements: CampusAnnouncement[];
  courses: CampusCourse[];
  facilities: CampusFacility[];
  session: UserSession;
  isHydrating: boolean;
  login: (payload: { email: string; password: string }) => Promise<void>;
  logout: () => void;
  signup: (payload: {
    email: string;
    password: string;
    usn: string;
  }) => Promise<void>;
  submitSupport: (payload: SupportFormData) => Promise<string>;
  submitEventRegistration: (payload: EventRegistrationPayload) => Promise<EventRegistration>;
  getSupportMessages: () => Promise<SupportMessage[]>;
  getAdminAnnouncements: () => Promise<CampusAnnouncement[]>;
  createAdminAnnouncement: (
    payload: AdminAnnouncementPayload,
  ) => Promise<CampusAnnouncement>;
  updateAdminAnnouncement: (
    announcementId: string,
    payload: Partial<AdminAnnouncementPayload>,
  ) => Promise<CampusAnnouncement>;
  deleteAdminAnnouncement: (announcementId: string) => Promise<void>;
  getAdminCourses: () => Promise<CampusCourse[]>;
  createAdminCourse: (payload: AdminCoursePayload) => Promise<CampusCourse>;
  updateAdminCourse: (
    courseId: string,
    payload: Partial<AdminCoursePayload>,
  ) => Promise<CampusCourse>;
  deleteAdminCourse: (courseId: string) => Promise<void>;
  getAdminFacilities: () => Promise<CampusFacility[]>;
  createAdminFacility: (payload: AdminFacilityPayload) => Promise<CampusFacility>;
  updateAdminFacility: (
    facilityId: string,
    payload: Partial<AdminFacilityPayload>,
  ) => Promise<CampusFacility>;
  deleteAdminFacility: (facilityId: string) => Promise<void>;
  updateSupportMessageStatus: (messageId: string, status: string) => Promise<SupportMessage>;
}

const CampusContext = createContext<CampusContextValue | null>(null);

function enrichSession(user: PublicUser): UserSession {
  return {
    ...user,
    isAuthenticated: true,
  };
}

export function CampusProvider({ children }: PropsWithChildren) {
  const [announcements, setAnnouncements] = useState<CampusAnnouncement[]>(fallbackAnnouncements);
  const [courses, setCourses] = useState<CampusCourse[]>(fallbackCourses);
  const [facilities, setFacilities] = useState<CampusFacility[]>(fallbackFacilities);
  const [session, setSession] = useState<UserSession>(initialSession);
  const [isHydrating, setIsHydrating] = useState(true);

  useEffect(() => {
    const hydrate = async () => {
      try {
        const [announcementData, courseData, facilityData] = await Promise.all([
          apiFetch<{ announcements: CampusAnnouncement[] }>("/announcements"),
          apiFetch<{ courses: CampusCourse[] }>("/courses"),
          apiFetch<{ facilities: CampusFacility[] }>("/facilities"),
        ]);

        setAnnouncements(announcementData.announcements);
        setCourses(courseData.courses);
        setFacilities(facilityData.facilities);
      } catch {
        setAnnouncements(fallbackAnnouncements);
        setCourses(fallbackCourses);
        setFacilities(fallbackFacilities);
      }

      try {
        const me = await apiFetch<{ user: PublicUser }>("/auth/me");
        setSession(enrichSession(me.user));
      } catch {
        setSession(initialSession);
      } finally {
        setIsHydrating(false);
      }
    };

    void hydrate();
  }, []);

  const login = async ({ email, password }: { email: string; password: string }) => {
    const data = await apiFetch<{ token: string; user: PublicUser }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    setToken(data.token);
    setSession(enrichSession(data.user));
  };

  const logout = () => {
    setToken(null);
    setSession(initialSession);
  };

  const signup = async ({
    email,
    password,
    usn,
  }: {
    email: string;
    password: string;
    usn: string;
  }) => {
    const data = await apiFetch<{ token: string; user: PublicUser }>("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ email, password, usn }),
    });
    setToken(data.token);
    setSession(enrichSession(data.user));
  };

  const submitSupport = async (payload: SupportFormData) => {
    const data = await apiFetch<{ message: string }>("/support", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return data.message;
  };

  const submitEventRegistration = useCallback(async (payload: EventRegistrationPayload) => {
    const data = await apiFetch<{ registration: EventRegistration }>("/event-registrations", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return data.registration;
  }, []);

  const getSupportMessages = useCallback(async () => {
    const data = await apiFetch<{ messages: SupportMessage[] }>("/admin/support-messages");
    return data.messages;
  }, []);

  const updateSupportMessageStatus = async (messageId: string, status: string) => {
    const data = await apiFetch<{ message: SupportMessage }>(
      `/admin/support-messages/${messageId}`,
      {
        method: "PATCH",
        body: JSON.stringify({ status }),
      },
    );
    return data.message;
  };

  const getAdminAnnouncements = async () => {
    const data = await apiFetch<{ announcements: CampusAnnouncement[] }>(
      "/admin/announcements",
    );
    return data.announcements;
  };

  const createAdminAnnouncement = async (payload: AdminAnnouncementPayload) => {
    const data = await apiFetch<{ announcement: CampusAnnouncement }>("/admin/announcements", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const created = data.announcement;
    setAnnouncements((current) => [created, ...current]);
    return created;
  };

  const updateAdminAnnouncement = async (
    announcementId: string,
    payload: Partial<AdminAnnouncementPayload>,
  ) => {
    const data = await apiFetch<{ announcement: CampusAnnouncement }>(
      `/admin/announcements/${announcementId}`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      },
    );
    const updated = data.announcement;
    setAnnouncements((current) =>
      current.map((entry) => (entry.id === announcementId ? updated : entry)),
    );
    return updated;
  };

  const deleteAdminAnnouncement = async (announcementId: string) => {
    await apiFetch(`/admin/announcements/${announcementId}`, {
      method: "DELETE",
    });
    setAnnouncements((current) => current.filter((entry) => entry.id !== announcementId));
  };

  const getAdminCourses = async () => {
    const data = await apiFetch<{ courses: CampusCourse[] }>("/admin/courses");
    return data.courses;
  };

  const createAdminCourse = async (payload: AdminCoursePayload) => {
    const data = await apiFetch<{ course: CampusCourse }>("/admin/courses", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const created = data.course;
    setCourses((current) => [created, ...current]);
    return created;
  };

  const updateAdminCourse = async (
    courseId: string,
    payload: Partial<AdminCoursePayload>,
  ) => {
    const data = await apiFetch<{ course: CampusCourse }>(`/admin/courses/${courseId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    const updated = data.course;
    setCourses((current) => current.map((entry) => (entry.id === courseId ? updated : entry)));
    return updated;
  };

  const deleteAdminCourse = async (courseId: string) => {
    await apiFetch(`/admin/courses/${courseId}`, {
      method: "DELETE",
    });
    setCourses((current) => current.filter((entry) => entry.id !== courseId));
  };

  const getAdminFacilities = async () => {
    const data = await apiFetch<{ facilities: CampusFacility[] }>("/admin/facilities");
    return data.facilities;
  };

  const createAdminFacility = async (payload: AdminFacilityPayload) => {
    const data = await apiFetch<{ facility: CampusFacility }>("/admin/facilities", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    const created = data.facility;
    setFacilities((current) => [created, ...current]);
    return created;
  };

  const updateAdminFacility = async (
    facilityId: string,
    payload: Partial<AdminFacilityPayload>,
  ) => {
    const data = await apiFetch<{ facility: CampusFacility }>(`/admin/facilities/${facilityId}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    const updated = data.facility;
    setFacilities((current) =>
      current.map((entry) => (entry.id === facilityId ? updated : entry)),
    );
    return updated;
  };

  const deleteAdminFacility = async (facilityId: string) => {
    await apiFetch(`/admin/facilities/${facilityId}`, {
      method: "DELETE",
    });
    setFacilities((current) => current.filter((entry) => entry.id !== facilityId));
  };

  return (
    <CampusContext.Provider
      value={{
        announcements,
        courses,
        facilities,
        session,
        isHydrating,
        login,
        logout,
        signup,
        submitSupport,
        submitEventRegistration,
        getSupportMessages,
        getAdminAnnouncements,
        createAdminAnnouncement,
        updateAdminAnnouncement,
        deleteAdminAnnouncement,
        getAdminCourses,
        createAdminCourse,
        updateAdminCourse,
        deleteAdminCourse,
        getAdminFacilities,
        createAdminFacility,
        updateAdminFacility,
        deleteAdminFacility,
        updateSupportMessageStatus,
      }}
    >
      {children}
    </CampusContext.Provider>
  );
}

export function useCampus() {
  const context = useContext(CampusContext);
  if (!context) {
    throw new Error("useCampus must be used within CampusProvider");
  }
  return context;
}
