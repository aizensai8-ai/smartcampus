import { motion } from "framer-motion";
import { ExternalLink, Sparkles, Ticket } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { CampusSectionHeading } from "@/components/campus/campus-section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCampus } from "@/context/campus-context";
import { useToast } from "@/context/toast-context";
import { upcomingEvents } from "@/data/mock-campus";

type RegistrationForm = {
  participantName: string;
  usn: string;
  college: string;
  email: string;
};

export function AnnouncementsPage() {
  const { announcements, submitEventRegistration } = useCampus();
  const { showToast } = useToast();
  const featuredAnnouncement = announcements[0];
  const [selectedEvent, setSelectedEvent] = useState<(typeof upcomingEvents)[number] | null>(
    upcomingEvents[0],
  );
  const [form, setForm] = useState<RegistrationForm>({
    participantName: "",
    usn: "",
    college: "",
    email: "",
  });
  const [registered, setRegistered] = useState("");
  const formRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedEvent || !form.participantName || !form.usn || !form.college || !form.email) {
      setRegistered("Please fill out every field to register.");
      return;
    }

    try {
      await submitEventRegistration({
        eventTitle: selectedEvent.title,
        eventDate: selectedEvent.date,
        participantName: form.participantName,
        usn: form.usn,
        college: form.college,
        email: form.email,
      });
      const message = `${form.participantName} is registered for ${selectedEvent.title}.`;
      setRegistered(message);
      showToast({
        tone: "success",
        title: "Registration saved",
        description: message,
      });
      setForm({ participantName: "", usn: "", college: "", email: "" });
    } catch {
      setRegistered("Registration failed. Please try again.");
      showToast({ tone: "error", title: "Registration failed", description: "Please try again." });
    }
  };

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <CampusSectionHeading
          eyebrow="Events / Announcements"
          title="Campus updates and event registrations in one Nex Campus lane"
          description="Results, event launches, and registrations stay together so students can read fast and register faster."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
            <CardContent className="p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200/70">
                Featured announcement
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white">
                {featuredAnnouncement?.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                {featuredAnnouncement?.body}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge variant="secondary" className="rounded-full px-3 py-1">
                  {featuredAnnouncement?.category}
                </Badge>
                <Badge className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-100 hover:bg-cyan-500/10">
                  {featuredAnnouncement?.publishedAt}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
            <CardContent className="p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200/70">
                    Upcoming events
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">Register for the next campus lane</h2>
                </div>
                <Ticket className="size-6 text-cyan-300" />
              </div>

              <div className="mt-6 space-y-4">
                {upcomingEvents.map((event, index) => (
                  <motion.article
                    key={event.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: index * 0.06, duration: 0.45 }}
                    className={`rounded-[1.5rem] border p-5 transition ${
                      selectedEvent?.title === event.title
                        ? "border-cyan-400/30 bg-cyan-500/10"
                        : "border-white/10 bg-white/5"
                    }`}
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/60">
                          {event.date}
                        </p>
                        <h3 className="mt-2 text-xl font-semibold text-white">{event.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-slate-300">{event.note}</p>
                        <p className="mt-3 text-sm text-slate-400">
                          {event.time} - {event.venue}
                        </p>
                      </div>
                      <Button
                        className="rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                        onClick={() => {
                          setSelectedEvent(event);
                          formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}
                      >
                        Register
                      </Button>
                    </div>
                  </motion.article>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Card ref={formRef} className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
            <CardContent className="p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200/70">
                    Registration form
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold text-white">
                    {selectedEvent ? selectedEvent.title : "Select an event"}
                  </h2>
                </div>
                <Sparkles className="size-6 text-cyan-300" />
              </div>

              <form className="mt-6 grid gap-5" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label className="text-slate-200">Participant name</Label>
                  <Input
                    value={form.participantName}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, participantName: event.target.value }))
                    }
                    placeholder="Your full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-200">USN</Label>
                  <Input
                    value={form.usn}
                    onChange={(event) => setForm((current) => ({ ...current, usn: event.target.value }))}
                    placeholder="1NC24CS001"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-200">College</Label>
                  <Input
                    value={form.college}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, college: event.target.value }))
                    }
                    placeholder="Your college name"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-200">Email</Label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, email: event.target.value }))
                    }
                    placeholder="you@example.com"
                  />
                </div>
                <Button className="rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                  Confirm registration
                </Button>
                {registered ? <p className="text-sm text-emerald-300">{registered}</p> : null}
              </form>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-cyan-400/20 bg-cyan-500/10 backdrop-blur-xl">
            <CardContent className="p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-100/80">
                Why this flow
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-white">
                Fast event discovery, simple registration
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-200">
                Nex Campus keeps the results notice, event launches, and registration details in
                one premium lane so students do not have to hunt across pages.
              </p>
              <Button asChild variant="outline" className="mt-6 rounded-full border-white/15 bg-white/5">
                <a href="mailto:jinkazamaxui@gmail.com">
                  <ExternalLink className="mr-2 size-4" />
                  Ask support
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

