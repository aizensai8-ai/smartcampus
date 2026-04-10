import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { HealthcareSectionHeading } from "@/components/healthcare/section-heading";
import { useHealthcare } from "@/context/healthcare-context";
import { useToast } from "@/context/toast-context";
import type {
  AvailabilityStatus,
  HealthcareProvider,
  Specialty,
} from "@/types/healthcare";

const specialties: Specialty[] = [
  "General Medicine",
  "Cardiology",
  "Dermatology",
  "Pediatrics",
  "Orthopedics",
  "Diagnostics",
];

const availabilityOptions: AvailabilityStatus[] = ["Available", "Limited", "Paused"];
const appointmentModeOptions = ["In-person", "Telehealth"] as const;

const emptyProvider: HealthcareProvider = {
  id: "",
  slug: "",
  name: "",
  specialty: "General Medicine",
  department: "",
  image: "",
  consultationFee: 900,
  yearsExperience: 8,
  rating: 4.5,
  reviewsCount: 0,
  shortDescription: "",
  description: "",
  services: [""],
  languages: ["English"],
  highlights: [""],
  nextAvailable: "",
  clinic: "",
  appointmentModes: ["In-person"],
  availabilityStatus: "Available",
  responseTime: "Replies within 30 minutes",
};

export function AdminProvidersPage() {
  const {
    createAdminProvider,
    deleteAdminProvider,
    getAdminProviders,
    session,
    updateAdminProvider,
  } = useHealthcare();
  const { showToast } = useToast();
  const [providers, setProviders] = useState<HealthcareProvider[]>([]);
  const [form, setForm] = useState<HealthcareProvider>(emptyProvider);
  const [editingId, setEditingId] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        setError("");
        setProviders(await getAdminProviders());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load providers.");
      } finally {
        setIsLoading(false);
      }
    };

    if (session.isAuthenticated && session.role === "admin") {
      void load();
    } else {
      setIsLoading(false);
    }
  }, [getAdminProviders, session.isAuthenticated, session.role]);

  if (!session.isAuthenticated || session.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  const resetForm = () => {
    setForm(emptyProvider);
    setEditingId("");
  };

  const serviceText = form.services.join("\n");
  const languageText = form.languages.join("\n");
  const highlightText = form.highlights.join("\n");

  return (
    <section className="min-h-[calc(100vh-160px)] px-4 py-16 md:py-20">
      <div className="mx-auto max-w-7xl space-y-8">
        <HealthcareSectionHeading
          eyebrow="Provider studio"
          title="Add, edit, and manage provider availability"
          description="This studio keeps the healthcare directory current while preserving the premium polish of the public-facing experience."
        />

        <div className="grid gap-6 xl:grid-cols-[440px_1fr]">
          <Card className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl">
            <CardContent className="p-6">
              <div className="space-y-5">
                <div>
                  <h2 className="text-2xl font-semibold text-white">
                    {editingId ? "Edit provider" : "Add provider"}
                  </h2>
                  <p className="mt-2 text-sm text-slate-300">
                    Keep ids and slugs unique so routing stays clean.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="provider-id" className="text-slate-200">
                      Provider id
                    </Label>
                    <Input
                      id="provider-id"
                      value={form.id}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, id: event.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="provider-slug" className="text-slate-200">
                      Slug
                    </Label>
                    <Input
                      id="provider-slug"
                      value={form.slug}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, slug: event.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="provider-name" className="text-slate-200">
                    Doctor name
                  </Label>
                  <Input
                    id="provider-name"
                    value={form.name}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, name: event.target.value }))
                    }
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="provider-specialty" className="text-slate-200">
                      Specialty
                    </Label>
                    <select
                      id="provider-specialty"
                      value={form.specialty}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          specialty: event.target.value as Specialty,
                        }))
                      }
                      className="flex h-12 w-full rounded-[1rem] border border-input bg-transparent px-3 py-2 text-sm outline-none"
                    >
                      {specialties.map((specialty) => (
                        <option key={specialty} value={specialty}>
                          {specialty}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="provider-department" className="text-slate-200">
                      Department
                    </Label>
                    <Input
                      id="provider-department"
                      value={form.department}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, department: event.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="provider-image" className="text-slate-200">
                    Image URL
                  </Label>
                  <Input
                    id="provider-image"
                    value={form.image}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, image: event.target.value }))
                    }
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="provider-fee" className="text-slate-200">
                      Consultation fee
                    </Label>
                    <Input
                      id="provider-fee"
                      type="number"
                      value={form.consultationFee}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          consultationFee: Number(event.target.value) || 0,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="provider-experience" className="text-slate-200">
                      Years experience
                    </Label>
                    <Input
                      id="provider-experience"
                      type="number"
                      value={form.yearsExperience}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          yearsExperience: Number(event.target.value) || 0,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="provider-rating" className="text-slate-200">
                      Rating
                    </Label>
                    <Input
                      id="provider-rating"
                      type="number"
                      step="0.1"
                      value={form.rating}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          rating: Number(event.target.value) || 0,
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="provider-reviews" className="text-slate-200">
                      Reviews
                    </Label>
                    <Input
                      id="provider-reviews"
                      type="number"
                      value={form.reviewsCount}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          reviewsCount: Number(event.target.value) || 0,
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="provider-short" className="text-slate-200">
                    Short description
                  </Label>
                  <textarea
                    id="provider-short"
                    value={form.shortDescription}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, shortDescription: event.target.value }))
                    }
                    className="min-h-20 w-full rounded-[1rem] border border-input bg-transparent px-3 py-2 text-sm outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="provider-description" className="text-slate-200">
                    Description
                  </Label>
                  <textarea
                    id="provider-description"
                    value={form.description}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, description: event.target.value }))
                    }
                    className="min-h-24 w-full rounded-[1rem] border border-input bg-transparent px-3 py-2 text-sm outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="provider-next" className="text-slate-200">
                      Next available
                    </Label>
                    <Input
                      id="provider-next"
                      value={form.nextAvailable}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, nextAvailable: event.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                  <Label htmlFor="provider-clinic" className="text-slate-200">
                      Clinic
                  </Label>
                    <Input
                      id="provider-clinic"
                      value={form.clinic}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, clinic: event.target.value }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="provider-response" className="text-slate-200">
                    Response time
                  </Label>
                  <Input
                    id="provider-response"
                    value={form.responseTime}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, responseTime: event.target.value }))
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="provider-services" className="text-slate-200">
                    Services
                  </Label>
                  <textarea
                    id="provider-services"
                    value={serviceText}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        services: event.target.value
                          .split("\n")
                          .map((entry) => entry.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="min-h-24 w-full rounded-[1rem] border border-input bg-transparent px-3 py-2 text-sm outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="provider-languages" className="text-slate-200">
                    Languages
                  </Label>
                  <textarea
                    id="provider-languages"
                    value={languageText}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        languages: event.target.value
                          .split("\n")
                          .map((entry) => entry.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="min-h-20 w-full rounded-[1rem] border border-input bg-transparent px-3 py-2 text-sm outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="provider-highlights" className="text-slate-200">
                    Highlights
                  </Label>
                  <textarea
                    id="provider-highlights"
                    value={highlightText}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        highlights: event.target.value
                          .split("\n")
                          .map((entry) => entry.trim())
                          .filter(Boolean),
                      }))
                    }
                    className="min-h-24 w-full rounded-[1rem] border border-input bg-transparent px-3 py-2 text-sm outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="provider-modes" className="text-slate-200">
                      Appointment modes
                    </Label>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {appointmentModeOptions.map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() =>
                            setForm((current) => ({
                              ...current,
                              appointmentModes: current.appointmentModes.includes(mode)
                                ? current.appointmentModes.filter((entry) => entry !== mode)
                                : [...current.appointmentModes, mode],
                            }))
                          }
                          className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                            form.appointmentModes.includes(mode)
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
                    <Label htmlFor="provider-availability" className="text-slate-200">
                      Availability
                    </Label>
                    <select
                      id="provider-availability"
                      value={form.availabilityStatus}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          availabilityStatus: event.target.value as AvailabilityStatus,
                        }))
                      }
                      className="flex h-12 w-full rounded-[1rem] border border-input bg-transparent px-3 py-2 text-sm outline-none"
                    >
                      {availabilityOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {error ? <p className="text-sm text-rose-300">{error}</p> : null}

                <div className="flex flex-wrap gap-3">
                  <Button
                    className="rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                    disabled={isSubmitting}
                    onClick={async () => {
                      try {
                        setIsSubmitting(true);
                        setError("");
                        if (editingId) {
                          const updated = await updateAdminProvider(editingId, form);
                          setProviders((current) =>
                            current.map((entry) => (entry.id === editingId ? updated : entry)),
                          );
                          showToast({
                            tone: "success",
                            title: "Provider updated",
                            description: `${updated.name} was updated successfully.`,
                          });
                        } else {
                          const created = await createAdminProvider(form);
                          setProviders((current) => [...current, created]);
                          showToast({
                            tone: "success",
                            title: "Provider created",
                            description: `${created.name} is now live in the portal.`,
                          });
                        }
                        resetForm();
                      } catch (err) {
                        setError(err instanceof Error ? err.message : "Unable to save provider.");
                      } finally {
                        setIsSubmitting(false);
                      }
                    }}
                  >
                    {isSubmitting ? "Saving..." : editingId ? "Update provider" : "Add provider"}
                  </Button>
                  <Button variant="outline" className="rounded-full border-white/15 bg-white/5" onClick={resetForm}>
                    Clear
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            {isLoading ? (
              <Card className="rounded-[2rem] border-white/10 bg-white/5">
                <CardContent className="p-8 text-sm text-slate-300">Loading providers...</CardContent>
              </Card>
            ) : (
              providers.map((provider) => (
                <Card
                  key={provider.id}
                  className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl"
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex gap-4">
                        <img
                          src={provider.image}
                          alt={provider.name}
                          className="size-24 rounded-[1.25rem] object-cover"
                        />
                        <div>
                          <p className="text-lg font-semibold text-white">{provider.name}</p>
                          <p className="mt-1 text-sm text-slate-300">
                            {provider.id} • {provider.slug}
                          </p>
                          <p className="mt-1 text-sm text-slate-300">
                            {provider.specialty} • {provider.department}
                          </p>
                          <p className="mt-1 text-sm text-slate-300">
                            Rs. {provider.consultationFee.toLocaleString("en-IN")} • Next {provider.nextAvailable}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <Button
                          variant="outline"
                          className="rounded-full border-white/15 bg-white/5"
                          onClick={() => {
                            setForm(provider);
                            setEditingId(provider.id);
                            setError("");
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          className="rounded-full border-rose-400/30 text-rose-200 hover:bg-rose-500/10"
                          onClick={async () => {
                            try {
                              await deleteAdminProvider(provider.id);
                              setProviders((current) =>
                                current.filter((entry) => entry.id !== provider.id),
                              );
                              if (editingId === provider.id) {
                                resetForm();
                              }
                              showToast({
                                tone: "info",
                                title: "Provider deleted",
                                description: `${provider.name} was removed.`,
                              });
                            } catch (err) {
                              showToast({
                                tone: "error",
                                title: "Could not delete provider",
                                description:
                                  err instanceof Error ? err.message : "Please try again.",
                              });
                            }
                          }}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
