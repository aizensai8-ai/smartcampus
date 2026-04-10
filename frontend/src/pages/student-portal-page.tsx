import { motion } from "framer-motion";
import {
  BookCheck,
  CalendarClock,
  IdCard,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

import { CampusSectionHeading } from "@/components/campus/campus-section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCampus } from "@/context/campus-context";

export function StudentPortalPage() {
  const { announcements, courses, facilities, session } = useCampus();
  const featuredAnnouncement = announcements[0];
  const featuredCourses = courses.slice(0, 3);
  const featuredFacilities = facilities.slice(0, 3);

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <CampusSectionHeading
          eyebrow="Student Portal"
          title="A calm place for Nex Campus students to check what matters next"
          description="Open your account, review campus status, see what is happening today, and move into courses, events, or support without friction."
        />

        {!session.isAuthenticated ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 grid gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr] lg:p-8"
          >
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200/70">
                Sign in required
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white">
                Log in to open your student profile.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
                The portal keeps your USN, campus notices, and support access in one premium place.
              </p>
              <Button asChild className="mt-6 rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                <Link to="/login">Login to continue</Link>
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
                {[
                "USN verification",
                "Course schedule",
                "Event feed",
                "Campus support",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4 text-sm text-slate-300"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <Card className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
              <CardContent className="space-y-6 p-8">
                <div className="flex items-center gap-3">
                  <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 via-emerald-300 to-sky-400 text-slate-950">
                    <IdCard className="size-5" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.22em] text-cyan-200/70">
                      Student profile
                    </p>
                    <h2 className="text-2xl font-semibold text-white">{session.name}</h2>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/60">Email</p>
                    <p className="mt-2 text-sm font-medium text-white">{session.email || "Not set"}</p>
                  </div>
                  <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/60">USN</p>
                    <p className="mt-2 text-sm font-medium text-white">
                      {session.usn ?? session.studentId ?? "Pending assignment"}
                    </p>
                  </div>
                </div>

                <div className="rounded-[1.4rem] border border-cyan-400/20 bg-cyan-500/10 p-5">
                  <p className="text-sm font-semibold text-cyan-100">Today&apos;s portal pulse</p>
                  <p className="mt-2 text-sm leading-7 text-slate-200">
                    Use the portal to jump straight to your next class, review announcements,
                    and keep support one click away on Nex Campus.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Button asChild className="rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                    <Link to="/courses">Browse courses</Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full border-white/15 bg-white/5">
                    <Link to="/support">Contact support</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6">
              <Card className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
                <CardContent className="space-y-5 p-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-cyan-200/70">
                        Featured announcement
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold text-white">
                        {featuredAnnouncement?.title}
                      </h3>
                    </div>
                    <Sparkles className="size-6 text-cyan-300" />
                  </div>
                  <p className="text-sm leading-7 text-slate-300">
                    {featuredAnnouncement?.body}
                  </p>
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>{featuredAnnouncement?.category}</span>
                    <span>{featuredAnnouncement?.publishedAt}</span>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    label: "Events",
                    value: `${announcements.length} live updates`,
                    icon: CalendarClock,
                  },
                  {
                    label: "Courses",
                    value: `${courses.length} active offerings`,
                    icon: BookCheck,
                  },
                  {
                    label: "Facilities",
                    value: `${facilities.length} service points`,
                    icon: ShieldCheck,
                  },
                  {
                    label: "Help",
                    value: "Support desk online",
                    icon: MessageSquare,
                  },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06, duration: 0.35 }}
                  >
                    <Card className="rounded-[1.4rem] border-white/10 bg-white/5 backdrop-blur-xl">
                      <CardContent className="p-5">
                        <item.icon className="size-5 text-cyan-300" />
                        <p className="mt-3 text-xs uppercase tracking-[0.22em] text-cyan-200/70">
                          {item.label}
                        </p>
                        <p className="mt-2 text-sm font-medium text-white">{item.value}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Card className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
            <CardContent className="p-8">
              <p className="text-sm uppercase tracking-[0.22em] text-cyan-200/70">Quick courses</p>
              <div className="mt-5 space-y-4">
                {featuredCourses.map((course) => (
                  <div
                    key={course.id}
                    className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/60">
                        {course.code}
                      </p>
                      <p className="mt-2 text-base font-semibold text-white">{course.title}</p>
                    </div>
                    <p className="mt-3 text-sm text-slate-300">{course.schedule}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
            <CardContent className="p-8">
              <p className="text-sm uppercase tracking-[0.22em] text-cyan-200/70">
                Campus services
              </p>
              <div className="mt-5 space-y-4">
                {featuredFacilities.map((facility) => (
                  <div
                    key={facility.id}
                    className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4"
                  >
                    <div>
                      <p className="text-base font-semibold text-white">{facility.name}</p>
                      <p className="mt-2 text-sm text-slate-300">{facility.building}</p>
                    </div>
                    <p className="mt-3 text-sm text-slate-300">{facility.hours}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
