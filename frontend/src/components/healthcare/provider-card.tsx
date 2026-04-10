import { motion } from "framer-motion";
import { CalendarHeart, ShieldCheck, Star } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { HealthcareProvider } from "@/types/healthcare";

interface ProviderCardProps {
  provider: HealthcareProvider;
  compact?: boolean;
}

const availabilityStyles: Record<HealthcareProvider["availabilityStatus"], string> = {
  Available: "bg-emerald-500/12 text-emerald-200 ring-1 ring-emerald-400/20",
  Limited: "bg-amber-500/12 text-amber-200 ring-1 ring-amber-400/20",
  Paused: "bg-slate-500/12 text-slate-200 ring-1 ring-slate-400/20",
};

export function ProviderCard({ provider, compact = false }: ProviderCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
    >
      <Card className="group overflow-hidden rounded-[1.8rem] border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] shadow-[0_24px_70px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl transition-shadow duration-500 hover:shadow-[0_32px_90px_-42px_rgba(14,165,233,0.35)]">
        <CardContent className="p-0">
          <div className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_20%_20%,rgba(14,165,233,0.18),transparent_30%),radial-gradient(circle_at_80%_18%,rgba(16,185,129,0.14),transparent_24%),linear-gradient(135deg,rgba(2,6,23,0.95),rgba(15,23,42,0.78))] p-6">
            <div className="mx-auto aspect-square max-w-[230px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-3 shadow-inner shadow-cyan-950/40">
              <img
                src={provider.image}
                alt={provider.name}
                className="size-full rounded-[1.1rem] object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
            <div
              className={cn(
                "absolute right-4 top-4 rounded-full border bg-slate-950/70 px-3 py-1 text-xs font-medium backdrop-blur",
                availabilityStyles[provider.availabilityStatus],
              )}
            >
              {provider.availabilityStatus}
            </div>
          </div>

          <div className={cn("space-y-5 p-6", compact && "space-y-4")}>
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-100 hover:bg-cyan-500/10">
                {provider.specialty}
              </Badge>
              <Badge variant="secondary" className="rounded-full px-3 py-1">
                {provider.department}
              </Badge>
            </div>

            <div className="space-y-2">
              <Link
                to={`/providers/${provider.slug}`}
                className="line-clamp-2 text-xl font-semibold tracking-tight transition hover:text-cyan-300"
              >
                {provider.name}
              </Link>
              <p className="line-clamp-2 text-sm text-muted-foreground">
                {provider.shortDescription}
              </p>
            </div>

            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-white">
                <span>{provider.rating.toFixed(1)}</span>
                <Star className="size-3 fill-current" />
              </div>
              <span>{provider.reviewsCount.toLocaleString("en-IN")} reviews</span>
            </div>

            <div className="grid gap-3 rounded-[1.25rem] border border-white/10 bg-white/5 p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/70">
                  Consultation
                </p>
                <p className="mt-1 text-lg font-semibold">
                  Rs. {provider.consultationFee.toLocaleString("en-IN")}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-300/70">
                  Next slot
                </p>
                <p className="mt-1 text-lg font-semibold">{provider.nextAvailable}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-white/6 px-3 py-2 text-xs text-muted-foreground">
              <ShieldCheck className="size-4 text-cyan-300" />
              {provider.responseTime}
            </div>

            <div className="flex gap-3">
              <Button asChild className="flex-1 rounded-full bg-cyan-500 text-slate-950 hover:bg-cyan-400">
                <Link to={`/providers/${provider.slug}`}>
                  <CalendarHeart className="mr-2 size-4" />
                  Book visit
                </Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-white/15 bg-white/5">
                <Link to={`/providers/${provider.slug}`}>View profile</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
