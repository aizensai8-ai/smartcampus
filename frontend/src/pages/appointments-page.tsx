import { CalendarCheck2, Clock3, MapPin, ShieldCheck, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useHealthcare } from "@/context/healthcare-context";
import { useToast } from "@/context/toast-context";

const statusStyles: Record<string, string> = {
  Requested: "bg-cyan-500/10 text-cyan-100",
  Confirmed: "bg-emerald-500/10 text-emerald-100",
  "Checked In": "bg-blue-500/10 text-blue-100",
  "In Consultation": "bg-violet-500/10 text-violet-100",
  Completed: "bg-slate-500/10 text-slate-100",
  Cancelled: "bg-rose-500/10 text-rose-100",
};

export function AppointmentsPage() {
  const location = useLocation();
  const { appointments, cancelAppointment, providers, session } = useHealthcare();
  const { showToast } = useToast();
  const createdAppointmentId = (location.state as { createdAppointmentId?: string } | null)
    ?.createdAppointmentId;

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Appointment tracker
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">
              Track, update, or cancel your bookings
            </h1>
            {!session.isAuthenticated ? (
              <p className="mt-3 text-sm text-slate-300">
                Log in to see your saved appointments and live status updates.
              </p>
            ) : null}
          </div>
          <Button asChild variant="outline" className="rounded-full border-white/15 bg-white/5">
            <Link to="/providers">Book another visit</Link>
          </Button>
        </div>

        {createdAppointmentId ? (
          <div className="mb-6 rounded-[1.5rem] border border-emerald-400/20 bg-emerald-500/10 px-5 py-4 text-sm text-emerald-100">
            Appointment {createdAppointmentId} has been added to your tracker.
          </div>
        ) : null}

        <div className="space-y-4">
          {appointments.length === 0 ? (
            <Card className="rounded-[2rem] border-dashed border-white/15 bg-white/5">
              <CardContent className="flex flex-col items-center px-6 py-16 text-center">
                <CalendarCheck2 className="size-12 text-cyan-300" />
                <h2 className="mt-6 text-2xl font-semibold text-white">No appointments yet</h2>
                <p className="mt-3 max-w-md text-slate-300">
                  Book a provider to see your timeline, status, and upcoming visit details in
                  one place.
                </p>
              </CardContent>
            </Card>
          ) : (
            appointments.map((appointment) => {
              const provider = providers.find((entry) => entry.id === appointment.doctorId);

              return (
                <Card
                  key={appointment.id}
                  className="rounded-[1.8rem] border-white/10 bg-white/5 backdrop-blur-xl"
                >
                  <CardContent className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex gap-4">
                      {provider ? (
                        <img
                          src={provider.image}
                          alt={provider.name}
                          className="size-24 rounded-[1.3rem] object-cover"
                        />
                      ) : null}
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-lg font-semibold text-white">{appointment.id}</p>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[appointment.status] ?? "bg-white/10 text-white"}`}
                          >
                            {appointment.status}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-slate-300">
                          {appointment.doctorName} • {appointment.specialty}
                        </p>
                        <p className="mt-2 text-sm text-slate-300">
                          Preferred on {appointment.preferredDate} • {appointment.preferredSlot}
                        </p>
                        <p className="mt-1 text-sm text-slate-300">
                          Mode: {appointment.appointmentMode} • Phone: {appointment.patientPhone}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                          <span className="inline-flex items-center gap-2">
                            <Clock3 className="size-4 text-cyan-300" />
                            Booked {new Date(appointment.bookingTime).toLocaleString("en-IN")}
                          </span>
                          {provider ? (
                            <span className="inline-flex items-center gap-2">
                              <MapPin className="size-4 text-cyan-300" />
                              {provider.clinic}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {appointment.status !== "Cancelled" && appointment.status !== "Completed" ? (
                        <Button
                          variant="outline"
                          className="rounded-full border-white/15 bg-white/5"
                          onClick={async () => {
                            try {
                              await cancelAppointment(appointment.id);
                              showToast({
                                tone: "info",
                                title: "Appointment cancelled",
                                description: `${appointment.id} has been cancelled.`,
                              });
                            } catch (err) {
                              showToast({
                                tone: "error",
                                title: "Could not pause pilot",
                                description:
                                  err instanceof Error ? err.message : "Please try again.",
                              });
                            }
                          }}
                        >
                          <X className="mr-2 size-4" />
                          Cancel
                        </Button>
                      ) : null}
                      <Button
                        asChild
                        className="rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                      >
                        <Link to="/support">
                          <ShieldCheck className="mr-2 size-4" />
                          Need help?
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
