import { useState, type FormEvent } from "react";

import { CampusSectionHeading } from "@/components/campus/campus-section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCampus } from "@/context/campus-context";
import { useToast } from "@/context/toast-context";
import type { SupportFormData } from "@/types/campus";

export function SupportPage() {
  const { submitSupport } = useCampus();
  const { showToast } = useToast();
  const [form, setForm] = useState<SupportFormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const message = await submitSupport(form);
      setSubmitted(message);
      showToast({
        tone: "success",
        title: "Support message sent",
        description: "Your request is now available in the admin support inbox.",
      });
    } catch (err) {
      setSubmitted(err instanceof Error ? err.message : "Unable to send message.");
      showToast({
        tone: "error",
        title: "Could not send message",
        description: err instanceof Error ? err.message : "Please try again in a moment.",
      });
    }
  };

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          <CampusSectionHeading
            eyebrow="Contact / Support"
            title="Keep Nex Campus support premium too"
            description="Use this desk for portal questions, event help, campus navigation, or service requests. It stays simple for students and visible for staff."
          />
          <div className="rounded-[1.7rem] border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200/70">
              Nex Campus desk
            </p>
            <p className="mt-3 text-lg text-white">jinkazamaxui@gmail.com</p>
            <p className="mt-2 text-sm text-slate-300">
              For demo purposes the support inbox is wired into the backend and visible to the
              staff account.
            </p>
          </div>
        </div>

        <Card className="rounded-[2rem] border-white/10 bg-white/5 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl">
          <CardContent className="p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="support-name" className="text-slate-200">
                  Full name
                </Label>
                <Input
                  id="support-name"
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, name: event.target.value }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="support-email" className="text-slate-200">
                  Email
                </Label>
                <Input
                  id="support-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, email: event.target.value }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="support-phone" className="text-slate-200">
                  Contact number
                </Label>
                <Input
                  id="support-phone"
                  required
                  value={form.phone}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, phone: event.target.value }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="support-subject" className="text-slate-200">
                  Subject
                </Label>
                <Input
                  id="support-subject"
                  required
                  value={form.subject}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, subject: event.target.value }))
                  }
                  placeholder="Portal help, event question, or facility issue"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="support-message" className="text-slate-200">
                  Message
                </Label>
                <textarea
                  id="support-message"
                  required
                  value={form.message}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, message: event.target.value }))
                  }
                  className="min-h-32 w-full rounded-2xl border border-input/70 bg-background/90 px-3 py-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-cyan-400"
                />
              </div>
              <Button className="w-full rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                Send support request
              </Button>
              {submitted ? (
                <p className="text-sm text-emerald-300">{submitted}</p>
              ) : null}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
