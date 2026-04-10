import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
import { CalendarHeart, Search, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TabContent {
  badge: string;
  title: string;
  description: string;
  buttonText: string;
  buttonHref?: string;
  imageSrc: string;
  imageAlt: string;
}

interface Tab {
  value: string;
  icon: React.ReactNode;
  label: string;
  content: TabContent;
}

interface Feature108Props {
  badge?: string;
  heading?: string;
  description?: string;
  tabs?: Tab[];
}

const Feature108 = ({
  badge = "Nex Campus",
  heading = "Built for calmer access, clearer trust, and better campus coordination",
  description = "From first open to final handoff, every step of Nex Campus is shaped to feel premium, reliable, and easy to trust.",
  tabs = [
    {
      value: "tab-1",
      icon: <Stethoscope className="h-auto w-4 shrink-0" />,
      label: "Find Care",
      content: {
        badge: "Curated specialists",
        title: "Courses and services are easy to scan without feeling crowded.",
        description:
          "Search by course, building, or support lane, then open a card that already feels trustworthy and composed.",
        buttonText: "Browse courses",
        buttonHref: "/courses",
        imageSrc:
          "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
        imageAlt: "Campus students reviewing a dashboard",
      },
    },
    {
      value: "tab-2",
      icon: <CalendarHeart className="h-auto w-4 shrink-0" />,
      label: "Events",
      content: {
        badge: "Announcements",
        title: "Campus updates stay clear, short, and tied to the student flow.",
        description:
          "Students can read event posts, closure notices, and campus operational updates without losing the premium feel.",
        buttonText: "Open announcements",
        buttonHref: "/announcements",
        imageSrc:
          "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop",
        imageAlt: "Campus event bulletin board",
      },
    },
    {
      value: "tab-3",
      icon: <Search className="h-auto w-4 shrink-0" />,
      label: "Facilities",
      content: {
        badge: "Visibility",
        title: "Spaces, hours, and support stay visible after the first visit.",
        description:
          "The portal keeps courses, announcements, facilities, and support close together so the experience still feels premium after the first confirmation.",
        buttonText: "View facilities",
        buttonHref: "/facilities",
        imageSrc:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
        imageAlt: "Modern campus building",
      },
    },
  ],
}: Feature108Props) => {
  return (
    <section className="relative overflow-hidden py-24 md:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(circle_at_top,rgba(244,63,94,0.08),transparent_60%)]" />
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-center gap-4 text-center">
          <Badge variant="outline" className="rounded-full border-cyan-300/30 bg-cyan-300/5 px-4 py-1 text-xs uppercase tracking-[0.28em] text-cyan-300">
            {badge}
          </Badge>
          <h2 className="max-w-3xl text-4xl font-bold tracking-[-0.03em] md:text-5xl">
            {heading}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            {description}
          </p>
        </div>
        <Tabs defaultValue={tabs[0].value} className="mt-8">
          <TabsList className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-4 sm:flex-row md:gap-4">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="flex min-w-44 items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-300 shadow-sm transition data-[state=active]:border-cyan-300/30 data-[state=active]:bg-cyan-400/10 data-[state=active]:text-white dark:border-neutral-800 dark:bg-neutral-950/70"
              >
                {tab.icon} {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <div className="mx-auto mt-10 max-w-6xl rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_90px_-50px_rgba(0,0,0,0.35)] backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/50 lg:p-14">
            {tabs.map((tab) => (
              <TabsContent
                key={tab.value}
                value={tab.value}
                className="grid place-items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 data-[state=inactive]:hidden"
              >
                <div className="flex flex-col gap-5">
                  <Badge variant="outline" className="w-fit rounded-full border-cyan-300/25 bg-background/90 px-4 py-1 text-cyan-300">
                    {tab.content.badge}
                  </Badge>
                  <h3 className="text-3xl font-semibold tracking-[-0.03em] lg:text-5xl">
                    {tab.content.title}
                  </h3>
                  <p className="text-muted-foreground lg:text-lg lg:leading-8">
                    {tab.content.description}
                  </p>
                  <Button
                    asChild
                    className="mt-2.5 w-fit gap-2 rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-400 px-6 text-slate-950 hover:brightness-110"
                    size="lg"
                  >
                    <Link
                      to={
                        tab.content.buttonHref ??
                        (tab.value === "tab-1"
                          ? "/courses"
                          : tab.value === "tab-2"
                            ? "/announcements"
                            : "/facilities")
                      }
                    >
                      {tab.content.buttonText}
                    </Link>
                  </Button>
                </div>
                <img
                  src={tab.content.imageSrc}
                  alt={tab.content.imageAlt}
                  className="h-72 w-full rounded-[1.75rem] object-cover ring-1 ring-black/5 dark:ring-white/5 lg:h-[26rem]"
                />
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export { Feature108 };
