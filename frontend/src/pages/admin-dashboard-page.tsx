import { Loader2, Save, Trash2 } from "lucide-react";
import { Navigate } from "react-router-dom";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";

import { CampusSectionHeading } from "@/components/campus/campus-section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCampus } from "@/context/campus-context";
import type {
  AdminAnnouncementPayload,
  AdminCoursePayload,
  AdminFacilityPayload,
  SupportMessage,
} from "@/types/campus";

const emptyAnnouncement: AdminAnnouncementPayload = {
  id: "",
  title: "",
  category: "",
  body: "",
  priority: "Medium",
  publishedAt: "",
  audience: "",
};

const emptyCourse: AdminCoursePayload = {
  id: "",
  slug: "",
  code: "",
  title: "",
  department: "",
  level: "Foundation",
  credits: 3,
  mode: "Hybrid",
  instructor: "",
  schedule: "",
  seatsAvailable: 0,
  status: "Open",
  overview: "",
  outcomes: [],
  tags: [],
};

const emptyFacility: AdminFacilityPayload = {
  id: "",
  slug: "",
  name: "",
  category: "",
  building: "",
  floor: "",
  hours: "",
  status: "Open",
  description: "",
  services: [],
  accessibility: [],
  occupancy: "",
  contact: "",
};

export function AdminDashboardPage() {
  const {
    announcements,
    courses,
    facilities,
    createAdminAnnouncement,
    updateAdminAnnouncement,
    deleteAdminAnnouncement,
    createAdminCourse,
    updateAdminCourse,
    deleteAdminCourse,
    createAdminFacility,
    updateAdminFacility,
    deleteAdminFacility,
    getSupportMessages,
    updateSupportMessageStatus,
    session,
    isHydrating,
  } = useCampus();

  const [supportMessages, setSupportMessages] = useState<SupportMessage[]>([]);
  const [activePanel, setActivePanel] = useState<"announcements" | "courses" | "facilities">(
    "announcements",
  );
  const [announcementForm, setAnnouncementForm] = useState(emptyAnnouncement);
  const [courseForm, setCourseForm] = useState(emptyCourse);
  const [facilityForm, setFacilityForm] = useState(emptyFacility);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session.role !== "admin") {
      setLoading(false);
      return;
    }

    const load = async () => {
      try {
        const inbox = await getSupportMessages();
        setSupportMessages(inbox);
      } catch {
        setSupportMessages([]);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [getSupportMessages, session.role]);

  const metrics = useMemo(
    () => [
      { label: "Announcements", value: announcements.length },
      { label: "Courses", value: courses.length },
      { label: "Facilities", value: facilities.length },
      { label: "Support", value: supportMessages.length },
    ],
    [announcements.length, courses.length, facilities.length, supportMessages.length],
  );

  if (!isHydrating && !session.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!isHydrating && session.role !== "admin") {
    return (
      <section className="px-4 py-16 md:py-20">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-200/70">
            Admin dashboard
          </p>
          <h1 className="mt-4 text-3xl font-semibold text-white">Admin access only</h1>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Your account does not have admin permissions. Contact the campus administrator
            if you believe this is an error.
          </p>
        </div>
      </section>
    );
  }

  const handleAnnouncementSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      if (announcementForm.id) {
        await updateAdminAnnouncement(announcementForm.id, announcementForm);
      } else {
        await createAdminAnnouncement({ ...announcementForm, id: `an-${Date.now()}` });
      }
      setAnnouncementForm(emptyAnnouncement);
    } finally {
      setSaving(false);
    }
  };

  const handleCourseSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      if (courseForm.id) {
        await updateAdminCourse(courseForm.id, courseForm);
      } else {
        await createAdminCourse({ ...courseForm, id: `cs-${Date.now()}` });
      }
      setCourseForm(emptyCourse);
    } finally {
      setSaving(false);
    }
  };

  const handleFacilitySubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      if (facilityForm.id) {
        await updateAdminFacility(facilityForm.id, facilityForm);
      } else {
        await createAdminFacility({ ...facilityForm, id: `fa-${Date.now()}` });
      }
      setFacilityForm(emptyFacility);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <CampusSectionHeading
          eyebrow="Admin Dashboard"
          title="One control room for campus announcements, courses, facilities, and support"
          description="This is the credibility layer for staff and admin users, kept intentionally compact and operational."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {metrics.map((metric) => (
            <Card key={metric.label} className="rounded-[1.4rem] border-white/10 bg-white/5">
              <CardContent className="p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/60">{metric.label}</p>
                <p className="mt-3 text-3xl font-semibold text-white">{metric.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {["announcements", "courses", "facilities"].map((panel) => (
            <Button
              key={panel}
              variant={activePanel === panel ? "default" : "outline"}
              className={`rounded-full ${
                activePanel === panel ? "bg-cyan-400 text-slate-950" : "border-white/15 bg-white/5"
              }`}
              onClick={() => setActivePanel(panel as typeof activePanel)}
            >
              {panel}
            </Button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <Card className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
            <CardContent className="p-8">
              {activePanel === "announcements" ? (
                <form className="space-y-4" onSubmit={handleAnnouncementSubmit}>
                  <h2 className="text-2xl font-semibold text-white">Manage announcements</h2>
                  <Field label="ID">
                    <Input
                      value={announcementForm.id}
                      onChange={(event) =>
                        setAnnouncementForm((current) => ({ ...current, id: event.target.value }))
                      }
                      placeholder="an-001"
                    />
                  </Field>
                  <Field label="Title">
                    <Input
                      value={announcementForm.title}
                      onChange={(event) =>
                        setAnnouncementForm((current) => ({ ...current, title: event.target.value }))
                      }
                    />
                  </Field>
                  <Field label="Category">
                    <Input
                      value={announcementForm.category}
                      onChange={(event) =>
                        setAnnouncementForm((current) => ({
                          ...current,
                          category: event.target.value,
                        }))
                      }
                    />
                  </Field>
                  <Field label="Audience">
                    <Input
                      value={announcementForm.audience}
                      onChange={(event) =>
                        setAnnouncementForm((current) => ({
                          ...current,
                          audience: event.target.value,
                        }))
                      }
                    />
                  </Field>
                  <Field label="Priority">
                    <Input
                      value={announcementForm.priority}
                      onChange={(event) =>
                        setAnnouncementForm((current) => ({
                          ...current,
                          priority: event.target.value as AdminAnnouncementPayload["priority"],
                        }))
                      }
                    />
                  </Field>
                  <Field label="Published date">
                    <Input
                      value={announcementForm.publishedAt}
                      onChange={(event) =>
                        setAnnouncementForm((current) => ({
                          ...current,
                          publishedAt: event.target.value,
                        }))
                      }
                      placeholder="2026-04-10"
                    />
                  </Field>
                  <Field label="Body">
                    <textarea
                      value={announcementForm.body}
                      onChange={(event) =>
                        setAnnouncementForm((current) => ({ ...current, body: event.target.value }))
                      }
                      className="min-h-32 w-full rounded-2xl border border-input/70 bg-background/90 px-3 py-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-cyan-400"
                    />
                  </Field>
                  <Button className="rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300" disabled={saving}>
                    {saving ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
                    Save announcement
                  </Button>
                </form>
              ) : activePanel === "courses" ? (
                <form className="space-y-4" onSubmit={handleCourseSubmit}>
                  <h2 className="text-2xl font-semibold text-white">Manage courses</h2>
                  <Field label="ID">
                    <Input
                      value={courseForm.id}
                      onChange={(event) =>
                        setCourseForm((current) => ({ ...current, id: event.target.value }))
                      }
                    />
                  </Field>
                  <Field label="Slug">
                    <Input
                      value={courseForm.slug}
                      onChange={(event) =>
                        setCourseForm((current) => ({ ...current, slug: event.target.value }))
                      }
                    />
                  </Field>
                  <Field label="Title">
                    <Input
                      value={courseForm.title}
                      onChange={(event) =>
                        setCourseForm((current) => ({ ...current, title: event.target.value }))
                      }
                    />
                  </Field>
                  <Field label="Code">
                    <Input
                      value={courseForm.code}
                      onChange={(event) =>
                        setCourseForm((current) => ({ ...current, code: event.target.value }))
                      }
                    />
                  </Field>
                  <Field label="Department">
                    <Input
                      value={courseForm.department}
                      onChange={(event) =>
                        setCourseForm((current) => ({
                          ...current,
                          department: event.target.value,
                        }))
                      }
                    />
                  </Field>
                  <Field label="Overview">
                    <textarea
                      value={courseForm.overview}
                      onChange={(event) =>
                        setCourseForm((current) => ({ ...current, overview: event.target.value }))
                      }
                      className="min-h-24 w-full rounded-2xl border border-input/70 bg-background/90 px-3 py-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-cyan-400"
                    />
                  </Field>
                  <Field label="Outcomes comma separated">
                    <Input
                      value={courseForm.outcomes.join(", ")}
                      onChange={(event) =>
                        setCourseForm((current) => ({
                          ...current,
                          outcomes: event.target.value.split(",").map((item) => item.trim()).filter(Boolean),
                        }))
                      }
                    />
                  </Field>
                  <Field label="Tags comma separated">
                    <Input
                      value={courseForm.tags.join(", ")}
                      onChange={(event) =>
                        setCourseForm((current) => ({
                          ...current,
                          tags: event.target.value.split(",").map((item) => item.trim()).filter(Boolean),
                        }))
                      }
                    />
                  </Field>
                  <Button className="rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300" disabled={saving}>
                    {saving ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
                    Save course
                  </Button>
                </form>
              ) : (
                <form className="space-y-4" onSubmit={handleFacilitySubmit}>
                  <h2 className="text-2xl font-semibold text-white">Manage facilities</h2>
                  <Field label="ID">
                    <Input
                      value={facilityForm.id}
                      onChange={(event) =>
                        setFacilityForm((current) => ({ ...current, id: event.target.value }))
                      }
                    />
                  </Field>
                  <Field label="Slug">
                    <Input
                      value={facilityForm.slug}
                      onChange={(event) =>
                        setFacilityForm((current) => ({ ...current, slug: event.target.value }))
                      }
                    />
                  </Field>
                  <Field label="Name">
                    <Input
                      value={facilityForm.name}
                      onChange={(event) =>
                        setFacilityForm((current) => ({ ...current, name: event.target.value }))
                      }
                    />
                  </Field>
                  <Field label="Category">
                    <Input
                      value={facilityForm.category}
                      onChange={(event) =>
                        setFacilityForm((current) => ({ ...current, category: event.target.value }))
                      }
                    />
                  </Field>
                  <Field label="Description">
                    <textarea
                      value={facilityForm.description}
                      onChange={(event) =>
                        setFacilityForm((current) => ({
                          ...current,
                          description: event.target.value,
                        }))
                      }
                      className="min-h-24 w-full rounded-2xl border border-input/70 bg-background/90 px-3 py-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-cyan-400"
                    />
                  </Field>
                  <Field label="Services comma separated">
                    <Input
                      value={facilityForm.services.join(", ")}
                      onChange={(event) =>
                        setFacilityForm((current) => ({
                          ...current,
                          services: event.target.value.split(",").map((item) => item.trim()).filter(Boolean),
                        }))
                      }
                    />
                  </Field>
                  <Field label="Accessibility comma separated">
                    <Input
                      value={facilityForm.accessibility.join(", ")}
                      onChange={(event) =>
                        setFacilityForm((current) => ({
                          ...current,
                          accessibility: event.target.value.split(",").map((item) => item.trim()).filter(Boolean),
                        }))
                      }
                    />
                  </Field>
                  <Button className="rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300" disabled={saving}>
                    {saving ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
                    Save facility
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
              <CardContent className="p-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold text-white">Live lists</h2>
                  <Badge className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-100 hover:bg-cyan-500/10">
                    {activePanel}
                  </Badge>
                </div>

                <div className="mt-6 space-y-4">
                  {activePanel === "announcements"
                    ? announcements.map((item) => (
                        <ItemRow
                          key={item.id}
                          title={item.title}
                          subtitle={`${item.category} • ${item.audience}`}
                          meta={`${item.priority} priority • ${item.publishedAt}`}
                          onEdit={() => setAnnouncementForm(item)}
                          onDelete={async () => deleteAdminAnnouncement(item.id)}
                        />
                      ))
                    : activePanel === "courses"
                      ? courses.map((item) => (
                          <ItemRow
                            key={item.id}
                            title={`${item.code} · ${item.title}`}
                            subtitle={`${item.department} • ${item.mode}`}
                            meta={`${item.status} • ${item.schedule}`}
                            onEdit={() => setCourseForm(item)}
                            onDelete={async () => deleteAdminCourse(item.id)}
                          />
                        ))
                      : facilities.map((item) => (
                          <ItemRow
                            key={item.id}
                            title={item.name}
                            subtitle={`${item.category} • ${item.building}`}
                            meta={`${item.status} • ${item.hours}`}
                            onEdit={() => setFacilityForm(item)}
                            onDelete={async () => deleteAdminFacility(item.id)}
                          />
                        ))}
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold text-white">Support inbox</h2>
                <div className="mt-6 space-y-4">
                  {!loading && supportMessages.length === 0 ? (
                    <p className="text-sm text-slate-300">No support messages yet.</p>
                  ) : (
                    supportMessages.map((message) => (
                      <div
                        key={message.id}
                        className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-sm font-semibold text-white">{message.subject}</p>
                            <p className="mt-1 text-xs text-slate-400">
                              {message.name} • {message.email}
                            </p>
                            <p className="mt-2 text-sm text-slate-300">{message.message}</p>
                          </div>
                          <Badge variant="outline" className="rounded-full px-3 py-1">
                            {message.status}
                          </Badge>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {["Open", "In Progress", "Resolved"].map((status) => (
                            <Button
                              key={status}
                              variant="outline"
                              className="rounded-full border-white/15 bg-white/5"
                              onClick={async () => {
                                const updated = await updateSupportMessageStatus(message.id, status);
                                setSupportMessages((current) =>
                                  current.map((entry) => (entry.id === message.id ? updated : entry)),
                                );
                              }}
                            >
                              {status}
                            </Button>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-slate-200">{label}</Label>
      {children}
    </div>
  );
}

function ItemRow({
  title,
  subtitle,
  meta,
  onEdit,
  onDelete,
}: {
  title: string;
  subtitle: string;
  meta: string;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-white">{title}</p>
          <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
          <p className="mt-2 text-xs text-slate-400">{meta}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="rounded-full border-white/15 bg-white/5" onClick={onEdit}>
            <Save className="mr-2 size-4" />
            Edit
          </Button>
          <Button variant="outline" className="rounded-full border-white/15 bg-white/5" onClick={onDelete}>
            <Trash2 className="mr-2 size-4" />
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
