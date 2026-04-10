import { CalendarDays, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useHealthcare } from "@/context/healthcare-context";
import { useToast } from "@/context/toast-context";

export function ProviderDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { bookAppointment, providers, session } = useHealthcare();
  const { showToast } = useToast();
  const provider = providers.find((entry) => entry.slug === slug);

  const [appointmentMode, setAppointmentMode] = useState<"In-person" | "Telehealth">(
    provider?.appointmentModes[0] ?? "In-person",
  );
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredSlot, setPreferredSlot] = useState("10:00 AM");
  const [patientPhone, setPatientPhone] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!provider) {
    return <Navigate to="/providers" replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!session.isAuthenticated) {
      setError("Log in first so the booking can be saved to your account.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");
      const appointmentId = await bookAppointment({
        doctorId: provider.id,
        doctorName: provider.name,
        specialty: provider.specialty,
        appointmentMode,
        preferredDate,
        preferredSlot,
        symptoms,
        patientPhone,
      });

      if (!appointmentId) {
        setError("Unable to create the appointment.");
        return;
      }

      showToast({
        tone: "success",
        title: "Appointment booked",
        description: `${appointmentId} has been created successfully.`,
      });
      navigate("/appointments", { state: { createdAppointmentId: appointmentId } });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to book appointment.");
      showToast({
        tone: "error",
        title: "Booking failed",
        description: err instanceof Error ? err.message : "Unable to book appointment.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <Card className="overflow-hidden rounded-[2rem] border-white/10 bg-white/5 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl">
          <CardContent className="p-0">
            <div className="grid gap-0 md:grid-cols-[1.04fr_0.96fr]">
              <div className="bg-[radial-gradient(circle_at_20%_20%,rgba(14,165,233,0.18),transparent_28%),linear-gradient(180deg,rgba(15,23,42,0.92),rgba(2,6,23,0.95))] p-8">
                <div className="mx-auto aspect-square max-w-[430px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 p-4">
                  <img
                    src={provider.image}
                    alt={provider.name}
                    className="size-full rounded-[1.4rem] object-cover"
                  />
                </div>
              </div>
              <div className="space-y-6 p-8">
                <div className="flex flex-wrap gap-2">
                  <Badge className="rounded-full bg-cyan-500/10 px-3 py-1 text-cyan-100 hover:bg-cyan-500/10">
                    {provider.specialty}
                  </Badge>
                  <Badge variant="secondary" className="rounded-full px-3 py-1">
                    {provider.availabilityStatus}
                  </Badge>
                </div>

                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-cyan-200/70">
                    {provider.department}
                  </p>
                  <h1 className="mt-2 text-4xl font-bold tracking-tight text-white">
                    {provider.name}
                  </h1>
                  <p className="mt-4 text-lg leading-8 text-slate-300">
                    {provider.description}
                  </p>
                </div>

                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-3xl font-bold text-white">
                      Rs. {provider.consultationFee.toLocaleString("en-IN")}
                    </p>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-200">
                      {provider.rating.toFixed(1)} / 5
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-300">
                    <ShieldCheck className="size-4 text-cyan-300" />
                    {provider.responseTime}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[1.3rem] border border-white/10 bg-white/5 p-4">
                    <CalendarDays className="size-5 text-cyan-300" />
                    <p className="mt-3 text-xs uppercase tracking-[0.24em] text-cyan-200/60">
                      Next available
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">{provider.nextAvailable}</p>
                  </div>
                  <div className="rounded-[1.3rem] border border-white/10 bg-white/5 p-4">
                    <Sparkles className="size-5 text-emerald-300" />
                    <p className="mt-3 text-xs uppercase tracking-[0.24em] text-cyan-200/60">
                      Clinic
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">{provider.clinic}</p>
                  </div>
                </div>

                <div className="rounded-[1.5rem] border border-dashed border-white/12 p-5">
                  <div className="flex items-center gap-3">
                    <Stethoscope className="size-5 text-cyan-300" />
                    <div>
                      <p className="font-medium text-white">Care style</p>
                      <p className="text-sm text-slate-300">
                        {provider.languages.join(" • ")} • {provider.appointmentModes.join(" / ")}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-300">
                    {provider.shortDescription}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="rounded-[2rem] border-white/10 bg-white/5 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-white">Visit highlights</h2>
              <ul className="mt-6 space-y-4 text-sm text-slate-300">
                {provider.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border-white/10 bg-white/5 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl">
            <CardContent className="p-8">
              <h2 className="text-2xl font-semibold text-white">Book this visit</h2>
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <Label className="text-slate-200">Appointment mode</Label>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {provider.appointmentModes.map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setAppointmentMode(mode)}
                        className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                          appointmentMode === mode
                            ? "border-cyan-400 bg-cyan-400/10 text-cyan-100"
                            : "border-white/10 bg-white/5 text-slate-200 hover:border-white/20"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="preferred-date" className="text-slate-200">
                    Preferred date
                  </Label>
                  <Input
                    id="preferred-date"
                    type="date"
                    value={preferredDate}
                    onChange={(event) => setPreferredDate(event.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="preferred-slot" className="text-slate-200">
                    Preferred slot
                  </Label>
                  <Input
                    id="preferred-slot"
                    value={preferredSlot}
                    onChange={(event) => setPreferredSlot(event.target.value)}
                    placeholder="10:00 AM"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="patient-phone" className="text-slate-200">
                    Phone number
                  </Label>
                  <Input
                    id="patient-phone"
                    value={patientPhone}
                    onChange={(event) => setPatientPhone(event.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="symptoms" className="text-slate-200">
                    What should the doctor know?
                  </Label>
                  <textarea
                    id="symptoms"
                    value={symptoms}
                    onChange={(event) => setSymptoms(event.target.value)}
                    className="min-h-32 w-full rounded-2xl border border-input/70 bg-background/90 px-3 py-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-cyan-400"
                    placeholder="Briefly describe symptoms, concern, or follow-up needs."
                  />
                </div>
                {error ? <p className="text-sm text-rose-300">{error}</p> : null}
                <Button
                  className="w-full rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                  disabled={isSubmitting}
                  type="submit"
                >
                  {isSubmitting ? "Booking..." : "Confirm appointment"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {!session.isAuthenticated ? (
            <Card className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-semibold text-white">Need to sign in first?</h2>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Sign in once to keep bookings, status tracking, and support requests tied
                  to your account.
                </p>
                <Button asChild className="mt-6 rounded-full bg-white text-slate-950 hover:bg-cyan-50">
                  <Link to="/login">Login to continue</Link>
                </Button>
              </CardContent>
            </Card>
          ) : null}
        </div>
      </div>
    </section>
  );
}
