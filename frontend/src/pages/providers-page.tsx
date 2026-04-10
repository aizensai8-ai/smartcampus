import { SearchX } from "lucide-react";
import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { HealthcareSectionHeading } from "@/components/healthcare/section-heading";
import { ProviderCard } from "@/components/healthcare/provider-card";
import { Badge } from "@/components/ui/badge";
import { useHealthcare } from "@/context/healthcare-context";

const specialities = [
  "General Medicine",
  "Cardiology",
  "Dermatology",
  "Pediatrics",
  "Orthopedics",
  "Diagnostics",
] as const;

const modes = ["In-person", "Telehealth"] as const;

export function ProvidersPage() {
  const { providers } = useHealthcare();
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim().toLowerCase();
  const specialty = searchParams.get("specialty");
  const mode = searchParams.get("mode");

  const filteredProviders = useMemo(
    () =>
      providers.filter((provider) => {
        const matchesQuery =
          !query ||
          `${provider.name} ${provider.department} ${provider.specialty} ${provider.shortDescription} ${provider.clinic}`
            .toLowerCase()
            .includes(query);
        const matchesSpecialty = !specialty || provider.specialty === specialty;
        const matchesMode = !mode || provider.appointmentModes.includes(mode as (typeof modes)[number]);
        return matchesQuery && matchesSpecialty && matchesMode;
      }),
    [mode, providers, query, specialty],
  );

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <HealthcareSectionHeading
          eyebrow="Provider directory"
          title="Find the right doctor or service without the usual friction"
          description="Search by specialty, mode, or clinic, then open a provider profile to review the care style, availability, and booking flow before you commit."
        />

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {query ? (
            <Badge className="rounded-full bg-cyan-500/10 px-4 py-2 text-cyan-100 hover:bg-cyan-500/10">
              Search: {query}
            </Badge>
          ) : null}
          {specialty ? (
            <Badge variant="secondary" className="rounded-full px-4 py-2">
              Specialty: {specialty}
            </Badge>
          ) : null}
          {mode ? (
            <Badge variant="outline" className="rounded-full px-4 py-2">
              Mode: {mode}
            </Badge>
          ) : null}
          <Badge variant="outline" className="rounded-full px-4 py-2">
            {filteredProviders.length} providers
          </Badge>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {specialities.map((item) => (
            <Badge
              key={item}
              variant={specialty === item ? "default" : "outline"}
              className="rounded-full px-4 py-2"
            >
              {item}
            </Badge>
          ))}
          {modes.map((item) => (
            <Badge
              key={item}
              variant={mode === item ? "default" : "outline"}
              className="rounded-full px-4 py-2"
            >
              {item}
            </Badge>
          ))}
        </div>

          {filteredProviders.length === 0 ? (
          <div className="mt-16 rounded-[2rem] border border-dashed border-white/15 bg-white/5 px-6 py-16 text-center">
            <SearchX className="mx-auto size-12 text-cyan-300" />
            <h2 className="mt-6 text-2xl font-semibold text-white">No providers found</h2>
            <p className="mt-3 text-slate-300">
              Try a different specialty, visit mode, or search term from the bar above.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {filteredProviders.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
