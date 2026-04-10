import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HealthcareSectionHeading } from "@/components/healthcare/section-heading";
import { useHealthcare } from "@/context/healthcare-context";
import { useToast } from "@/context/toast-context";
import type { AdminAppointment, AppointmentStatus } from "@/types/healthcare";

const appointmentStatuses: AppointmentStatus[] = [
  "Requested",
  "Confirmed",
  "Checked In",
  "In Consultation",
  "Completed",
  "Cancelled",
];

export function AdminAppointmentsPage() {
  const { getAdminAppointments, session, updateAdminAppointmentStatus } = useHealthcare();
  const { showToast } = useToast();
  const [appointments, setAppointments] = useState<AdminAppointment[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        setError("");
        setAppointments(await getAdminAppointments());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load appointments.");
      } finally {
        setIsLoading(false);
      }
    };

    if (session.isAuthenticated && session.role === "admin") {
      void load();
    } else {
      setIsLoading(false);
    }
  }, [getAdminAppointments, session.isAuthenticated, session.role]);

  if (!session.isAuthenticated || session.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return (
    <section className="min-h-[calc(100vh-160px)] px-4 py-16 md:py-20">
      <div className="mx-auto max-w-6xl space-y-8">
        <HealthcareSectionHeading
          eyebrow="Admin desk"
          title="View and update patient appointments"
          description="This private desk gives hospital staff a clean, high-trust place to move appointments through the care flow."
        />

        {isLoading ? (
          <Card className="rounded-[2rem] border-white/10 bg-white/5">
            <CardContent className="p-8 text-sm text-slate-300">Loading appointments...</CardContent>
          </Card>
        ) : error ? (
          <Card className="rounded-[2rem] border-rose-400/20 bg-rose-500/10">
            <CardContent className="p-8 text-sm text-rose-200">{error}</CardContent>
          </Card>
        ) : (
          <div className="grid gap-5">
            {appointments.map((appointment) => (
              <Card
                key={appointment.id}
                className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-xl font-semibold text-white">{appointment.id}</h2>
                        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                          {appointment.status}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-slate-300">
                        {appointment.patientName} • {appointment.patientEmail}
                      </p>
                      <p className="mt-1 text-sm text-slate-300">
                        Doctor: {appointment.doctorName} • {appointment.specialty}
                      </p>
                      <p className="mt-1 text-sm text-slate-300">
                        Mode: {appointment.appointmentMode} • Phone: {appointment.patientPhone}
                      </p>
                      <p className="mt-1 text-sm text-slate-300">
                        Preferred: {appointment.preferredDate} at {appointment.preferredSlot}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{appointment.symptoms}</p>
                      <p className="mt-3 text-lg font-semibold text-white">
                          Booked {new Date(appointment.bookingTime).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {appointmentStatuses.map((status) => (
                        <Button
                          key={status}
                          variant={status === appointment.status ? "default" : "outline"}
                          className="rounded-full"
                          disabled={updatingId === appointment.id}
                          onClick={async () => {
                            if (status === appointment.status) {
                              return;
                            }
                            try {
                              setUpdatingId(appointment.id);
                              const updated = await updateAdminAppointmentStatus(
                                appointment.id,
                                status,
                              );
                              setAppointments((current) =>
                                current.map((entry) =>
                                  entry.id === appointment.id ? updated : entry,
                                ),
                              );
                              showToast({
                                tone: "success",
                                title: "Appointment updated",
                                description: `${appointment.id} is now ${status}.`,
                              });
                            } catch (err) {
                              showToast({
                                tone: "error",
                                title: "Could not update appointment",
                                description:
                                  err instanceof Error ? err.message : "Please try again.",
                              });
                            } finally {
                              setUpdatingId("");
                            }
                          }}
                        >
                          {status}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
