import { motion } from "framer-motion";
import { MapPinned, SearchX } from "lucide-react";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { CampusSectionHeading } from "@/components/campus/campus-section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useCampus } from "@/context/campus-context";

const categories = ["Library", "Lab", "Support", "Events", "Dining", "Housing"] as const;

export function FacilitiesPage() {
  const { facilities } = useCampus();
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const category = searchParams.get("category");

  const filteredFacilities = useMemo(
    () =>
      facilities.filter((facility) => {
        const matchesQuery =
          !query ||
          `${facility.name} ${facility.category} ${facility.building} ${facility.floor} ${facility.description} ${facility.services.join(" ")}`.toLowerCase().includes(query);
        const matchesCategory = !category || facility.category === category;
        return matchesQuery && matchesCategory;
      }),
    [category, facilities, query],
  );

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <CampusSectionHeading
          eyebrow="Facilities"
          title="Campus services and spaces without extra status clutter"
          description="The directory keeps locations, timing, and core support in focus while removing the noisy open/limited indicators."
        />

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {query ? (
            <Badge className="rounded-full bg-cyan-500/10 px-4 py-2 text-cyan-100 hover:bg-cyan-500/10">
              Search: {query}
            </Badge>
          ) : null}
          {category ? (
            <Badge variant="secondary" className="rounded-full px-4 py-2">
              Category: {category}
            </Badge>
          ) : null}
          <Badge variant="outline" className="rounded-full px-4 py-2">
            {filteredFacilities.length} spaces
          </Badge>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {categories.map((item) => (
            <Badge
              key={item}
              variant={category === item ? "default" : "outline"}
              className="rounded-full px-4 py-2"
            >
              {item}
            </Badge>
          ))}
        </div>

        {filteredFacilities.length === 0 ? (
          <div className="mt-16 rounded-[2rem] border border-dashed border-white/15 bg-white/5 px-6 py-16 text-center">
            <SearchX className="mx-auto size-12 text-cyan-300" />
            <h2 className="mt-6 text-2xl font-semibold text-white">No facilities found</h2>
            <p className="mt-3 text-slate-300">
              Try a different category or search term from the navbar.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {filteredFacilities.map((facility, index) => (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.06, duration: 0.45 }}
              >
                <Card className="h-full rounded-[1.8rem] border-white/10 bg-white/5 backdrop-blur-xl">
                  <CardContent className="flex h-full flex-col gap-5 p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/70">
                          {facility.category}
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold text-white">{facility.name}</h2>
                        <p className="mt-2 text-sm text-slate-300">
                          {facility.building} - {facility.floor}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                        <MapPinned className="size-5 text-cyan-300" />
                      </div>
                    </div>

                    <p className="text-sm leading-7 text-slate-300">{facility.description}</p>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/60">
                          Hours
                        </p>
                        <p className="mt-2 text-sm font-medium text-white">{facility.hours}</p>
                      </div>
                      <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/60">
                          Contact
                        </p>
                        <p className="mt-2 text-sm font-medium text-white">{facility.contact}</p>
                      </div>
                    </div>

                    <ul className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                      <li className="mb-3 font-medium text-white">Services</li>
                      {facility.services.map((service) => (
                        <li key={service} className="mt-2">
                          {service}
                        </li>
                      ))}
                    </ul>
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
