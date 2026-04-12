import { motion } from "framer-motion";
import {
  BellRing,
  BookOpen,
  Building2,
  CalendarHeart,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import { Feature108 } from "@/components/blocks/shadcnblocks-com-feature108";
import { CampusSectionHeading } from "@/components/campus/campus-section-heading";
import { BackgroundPaperShaders } from "@/components/ui/background-paper-shaders";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EvervaultCard } from "@/components/ui/evervault-card";
import { Spotlight } from "@/components/ui/spotlight";
import { useCampus } from "@/context/campus-context";
import { upcomingEvents } from "@/data/mock-campus";

const trustItems = [
  {
    title: "Student-first access",
    description: "The portal, support, and campus resources stay one click away from the hero.",
    icon: GraduationCap,
  },
  {
    title: "Live campus signals",
    description: "Announcements, spaces, and academic details are surfaced with real operational clarity.",
    icon: BellRing,
  },
  {
    title: "Premium campus flow",
    description: "The visual language stays cinematic, glassy, and composed instead of becoming generic.",
    icon: ShieldCheck,
  },
];

export function HomePage() {
  const { announcements, courses, facilities } = useCampus();
  const featuredAnnouncements = announcements.slice(0, 3);
  const featuredCourses = courses.slice(0, 3);
  const featuredFacilities = facilities.slice(0, 3);
  return (
    <div className="w-full overflow-x-hidden selection:bg-cyan-400/30">
      <section className="relative flex min-h-[700px] w-full overflow-hidden bg-black md:min-h-[900px]">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(56,189,248,0.26),transparent_22%),radial-gradient(circle_at_72%_24%,rgba(16,185,129,0.22),transparent_24%),radial-gradient(circle_at_82%_70%,rgba(34,197,94,0.16),transparent_20%),linear-gradient(120deg,rgba(255,255,255,0.05),transparent_30%,rgba(255,255,255,0.02))]" />
        <div className="hero-noise absolute inset-0 opacity-40" />
        <div className="cinematic-grid absolute inset-0 opacity-[0.09]" />

        <div className="relative z-10 flex h-full w-full flex-col md:flex-row">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-1 flex-col items-start justify-center px-6 py-16 md:px-12 lg:px-20"
          >
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.6 }}
              className="text-xs font-semibold uppercase tracking-[0.42em] text-cyan-200/85"
            >
              Nex Campus platform
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-4xl bg-gradient-to-b from-white via-cyan-50 to-slate-400 bg-clip-text text-5xl font-bold text-transparent md:text-7xl lg:text-[6.5rem]"
            >
              Nex Campus, coordinated like a living system.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.7 }}
              className="mt-5 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl"
            >
              Students can open the portal, check announcements, browse courses, find
              facilities, and reach support from one polished experience that feels premium
              end to end.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.65 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Button
                asChild
                className="rounded-full bg-white px-8 py-6 text-base font-semibold text-black shadow-[0_18px_50px_-20px_rgba(255,255,255,0.35)] hover:bg-neutral-200"
              >
                <Link to="/portal">Enter student portal</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-white/15 bg-white/5 px-8 py-6 text-base text-white hover:bg-white/10"
              >
                <Link to="/courses">Explore courses</Link>
              </Button>
            </motion.div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Announcements", value: `${announcements.length} live items` },
                { label: "Courses", value: `${courses.length} curated tracks` },
                { label: "Facilities", value: `${facilities.length} active spaces` },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.38 + index * 0.08, duration: 0.45 }}
                  className="rounded-[1.35rem] border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
                >
                  <p className="text-xs uppercase tracking-[0.26em] text-cyan-200/60">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">{stat.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.18, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-1"
          >
            <div className="relative mx-auto flex min-h-[620px] w-full max-w-3xl items-center justify-center px-4 py-10 lg:px-0">
              <div className="absolute inset-8 rounded-[2.5rem] bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.22),transparent_28%),radial-gradient(circle_at_78%_34%,rgba(16,185,129,0.18),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] blur-3xl" />
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-[10%] top-[12%] h-28 w-28 rounded-full bg-cyan-400/15 blur-3xl"
              />
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute right-[8%] top-[28%] h-32 w-32 rounded-full bg-emerald-400/12 blur-3xl"
              />

              <div className="relative w-full rounded-[2rem] border border-white/10 bg-white/6 p-5 shadow-[0_30px_120px_-50px_rgba(0,0,0,0.8)] backdrop-blur-2xl md:p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/70">
                      Nex Campus overview
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">
                      Your campus dashboard
                    </h3>
                  </div>
                  <div className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                    Live
                  </div>
                </div>

                <div className="mt-5 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
                  <div className="rounded-[1.6rem] border border-white/10 bg-black/35 p-5">
                    <p className="text-[0.65rem] uppercase tracking-[0.3em] text-cyan-200/70">
                      Portal signal
                    </p>
                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <p className="text-4xl font-semibold text-white">Ready</p>
                        <p className="mt-2 max-w-xs text-sm leading-7 text-slate-300">
                          Student access, announcements, and support are aligned in one calm
                          entry point.
                        </p>
                      </div>
                      <div className="rounded-[1.35rem] border border-white/10 bg-white/5 px-4 py-3">
                        <p className="text-xs uppercase tracking-[0.25em] text-cyan-200/65">
                          Next event
                        </p>
                        <p className="mt-2 text-sm font-semibold text-white">{upcomingEvents[0].title}</p>
                        <p className="mt-1 text-xs text-slate-400">{upcomingEvents[0].venue} · {upcomingEvents[0].time}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4">
                    <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
                      <p className="text-[0.65rem] uppercase tracking-[0.3em] text-cyan-200/70">
                        Student portal
                      </p>
                      <p className="mt-3 text-3xl font-semibold text-white">Open</p>
                      <p className="mt-2 text-sm text-slate-300">Identity and support are online.</p>
                    </div>
                    <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5">
                      <p className="text-[0.65rem] uppercase tracking-[0.3em] text-cyan-200/70">
                        Campus flow
                      </p>
                      <p className="mt-3 text-3xl font-semibold text-white">{announcements.length}</p>
                      <p className="mt-2 text-sm text-slate-300">Announcements currently active.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  <div className="rounded-[1.3rem] border border-white/10 bg-black/30 px-4 py-3">
                    <p className="text-[0.62rem] uppercase tracking-[0.28em] text-cyan-200/70">
                      Portal status
                    </p>
                    <p className="mt-2 text-sm font-semibold text-white">Live and ready</p>
                  </div>
                  <div className="rounded-[1.3rem] border border-white/10 bg-black/30 px-4 py-3">
                    <p className="text-[0.62rem] uppercase tracking-[0.28em] text-cyan-200/70">
                      Courses
                    </p>
                    <p className="mt-2 text-sm font-semibold text-white">{courses.length} featured</p>
                  </div>
                  <div className="rounded-[1.3rem] border border-white/10 bg-black/30 px-4 py-3">
                    <p className="text-[0.62rem] uppercase tracking-[0.28em] text-cyan-200/70">
                      Facilities
                    </p>
                    <p className="mt-2 text-sm font-semibold text-white">{facilities.length} active spaces</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black via-black/85 to-transparent" />
      </section>

      <section className="border-b border-white/10 bg-slate-950/70 py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 md:grid-cols-3">
          {trustItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.55 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5"
            >
              <item.icon className="mb-4 size-8 text-cyan-300" />
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <Feature108
        badge="Nex Campus"
        heading="Built for portal access, live updates, course discovery, and campus support"
        description="The same premium section structure now introduces student navigation, event registration, course exploration, and service visibility instead of a generic demo flow."
        tabs={[
          {
            value: "tab-1",
            icon: <BookOpen className="h-auto w-4 shrink-0" />,
            label: "Student Portal",
            content: {
              badge: "Access layer",
              title: "A dedicated portal for identity, notices, and support.",
              description:
                "Students can move from the homepage into a controlled portal experience that keeps campus updates and support close by.",
              buttonText: "Open portal",
              buttonHref: "/portal",
              imageSrc:
                "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
              imageAlt: "Students using a campus portal",
            },
          },
          {
            value: "tab-2",
            icon: <CalendarHeart className="h-auto w-4 shrink-0" />,
            label: "Events",
            content: {
              badge: "Announcements",
              title: "Campus events and announcements stay visible without noise.",
              description:
                "The announcement feed is built like a premium newsroom stack so important updates remain clear and credible.",
              buttonText: "View events",
              buttonHref: "/announcements",
              imageSrc:
                "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop",
              imageAlt: "Campus event announcement board",
            },
          },
          {
            value: "tab-3",
            icon: <Building2 className="h-auto w-4 shrink-0" />,
            label: "Facilities",
            content: {
              badge: "Support map",
              title: "Spaces, services, and access points stay easy to find.",
              description:
                "Facilities are grouped by function, opening hours, and support level so students can get where they need to go faster.",
              buttonText: "Explore facilities",
              buttonHref: "/facilities",
              imageSrc:
                "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
              imageAlt: "Modern campus building",
            },
          },
        ]}
      />

      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_10%,rgba(14,165,233,0.12),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(16,185,129,0.08),transparent_28%)]" />
        <div className="relative mx-auto max-w-7xl px-4">
          <CampusSectionHeading
            eyebrow="Featured courses"
            title="A small set of courses that feels intentional"
            description="The homepage leads with a curated course lineup so the campus feels composed from the first click."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <Card
                key={course.id}
                className="rounded-[1.8rem] border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <CardContent className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/65">
                    {course.code}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold text-white">{course.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{course.overview}</p>
                  <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
                    <span>{course.instructor}</span>
                    <span>{course.schedule}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-neutral-50 py-24 dark:bg-neutral-900/50">
        <div className="mx-auto max-w-6xl px-4">
          <CampusSectionHeading
            eyebrow="Student lanes"
            title="Access points that feel premium and useful"
            description="The campus should feel navigable instantly, with well-scored lanes for announcements, classes, facilities, and support."
          />
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
            >
              <Link className="block h-80" to="/portal">
                <EvervaultCard text="Student Portal" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: 0.08, duration: 0.55 }}
            >
              <Link className="block h-80" to="/courses">
                <EvervaultCard text="Courses" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: 0.16, duration: 0.55 }}
            >
              <Link className="block h-80" to="/facilities">
                <EvervaultCard text="Facilities" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <div className="mx-auto max-w-7xl px-4">
          <CampusSectionHeading
            eyebrow="Announcements"
            title="Important updates stay visible without feeling disruptive"
            description="A small, well-designed announcements stack is enough to make the portal feel alive and operational."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {featuredAnnouncements.map((announcement, index) => (
              <motion.article
                key={announcement.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08, duration: 0.55 }}
                className="rounded-[1.7rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/65">
                  {announcement.category}
                </p>
                <h3 className="mt-4 text-xl font-semibold text-white">{announcement.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{announcement.body}</p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                    {announcement.priority} priority
                  </span>
                  <span className="text-xs text-slate-400">{announcement.publishedAt}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <div className="mx-auto max-w-7xl px-4">
          <CampusSectionHeading
            eyebrow="Facilities"
            title="Services that feel easy to trust and easy to reach"
            description="Campus spaces should work like infrastructure, not clutter. These facilities cards keep the support layer clear."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {featuredFacilities.map((facility) => (
              <Card
                key={facility.id}
                className="rounded-[1.8rem] border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <CardContent className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/65">
                    {facility.category}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold text-white">{facility.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{facility.description}</p>
                  <div className="mt-5 flex items-center justify-between text-sm text-slate-400">
                    <span>{facility.hours}</span>
                    <span>{facility.status}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden px-4 py-24">
        <div className="relative mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.09),rgba(255,255,255,0.03))] px-6 py-12 text-center shadow-[0_36px_120px_-48px_rgba(0,0,0,0.72)] backdrop-blur-2xl md:px-12 md:py-16"
          >
            <BackgroundPaperShaders className="opacity-35" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_48%)]" />
            <p className="relative text-xs font-semibold uppercase tracking-[0.38em] text-cyan-200/85">
              Need help now?
            </p>
            <h2 className="relative mx-auto mt-5 max-w-3xl text-4xl font-bold tracking-[-0.04em] md:text-6xl">
              Keep support and campus updates one click away.
            </h2>
            <p className="relative mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Open the portal, review announcements, browse courses, and contact support in the
              same clean visual language that makes the rest of Nex Campus feel premium.
            </p>
            <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                asChild
                className="rounded-full bg-cyan-400 px-8 py-6 text-base font-semibold text-slate-950 hover:bg-cyan-300"
              >
                <Link to="/portal">Open student portal</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-white/15 bg-white/5 px-8 py-6 text-base text-white hover:bg-white/10"
              >
                <Link to="/support">Contact support</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

