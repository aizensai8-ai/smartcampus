import { motion } from "framer-motion";
import { BookOpen, SearchX, Sparkles } from "lucide-react";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { CampusSectionHeading } from "@/components/campus/campus-section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useCampus } from "@/context/campus-context";

export function CoursesPage() {
  const { courses } = useCampus();
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();

  const filteredCourses = useMemo(
    () =>
      courses.filter((course) => {
        if (!query) return true;
        return `${course.title} ${course.code} ${course.department} ${course.instructor} ${course.overview} ${course.tags.join(" ")}`
          .toLowerCase()
          .includes(query);
      }),
    [courses, query],
  );

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <CampusSectionHeading
          eyebrow="Courses"
          title="Four focused course options for Nex Campus students"
          description="The catalog stays minimal and premium with no extra delivery filters or seat clutter."
        />

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {query ? (
            <Badge className="rounded-full bg-cyan-500/10 px-4 py-2 text-cyan-100 hover:bg-cyan-500/10">
              Search: {query}
            </Badge>
          ) : null}
          <Badge variant="outline" className="rounded-full px-4 py-2">
            {filteredCourses.length} courses
          </Badge>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="mt-16 rounded-[2rem] border border-dashed border-white/15 bg-white/5 px-6 py-16 text-center">
            <SearchX className="mx-auto size-12 text-cyan-300" />
            <h2 className="mt-6 text-2xl font-semibold text-white">No courses found</h2>
            <p className="mt-3 text-slate-300">
              Try a different search term from the navbar.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-2">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
              >
                <Card className="h-full rounded-[1.8rem] border-white/10 bg-white/5 backdrop-blur-xl">
                  <CardContent className="flex h-full flex-col justify-between gap-5 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/70">
                          {course.code}
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold text-white">{course.title}</h2>
                        <p className="mt-2 text-sm text-slate-300">{course.department}</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                        <BookOpen className="size-5 text-cyan-300" />
                      </div>
                    </div>

                    <p className="text-sm leading-7 text-slate-300">{course.overview}</p>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/60">
                          Instructor
                        </p>
                        <p className="mt-2 text-sm font-medium text-white">{course.instructor}</p>
                      </div>
                      <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/60">
                          Schedule
                        </p>
                        <p className="mt-2 text-sm font-medium text-white">{course.schedule}</p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <Sparkles className="size-4 text-cyan-300" />
                        {course.credits} credits
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {course.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
