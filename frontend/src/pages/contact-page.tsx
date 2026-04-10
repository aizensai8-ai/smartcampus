import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCommerce } from "@/context/commerce-context";
import { useToast } from "@/context/toast-context";
import type { ContactFormData } from "@/types/commerce";

export function ContactPage() {
  const { submitContact } = useCommerce();
  const { showToast } = useToast();
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const message = await submitContact(form);
      setSubmitted(message);
      showToast({
        tone: "success",
        title: "Message sent",
        description: "Your message has been stored and is ready for follow-up.",
      });
    } catch (err) {
      setSubmitted(err instanceof Error ? err.message : "Unable to send message.");
      showToast({
        tone: "error",
        title: "Could not send message",
        description:
          err instanceof Error ? err.message : "Please try again in a moment.",
      });
    }
  };

  return (
    <section className="px-4 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
            Contact us
          </p>
          <h1 className="text-5xl font-bold tracking-tight">
            Keep support feeling premium too.
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            This form is frontend-wired for now and ready to connect to a real
            Gmail or transactional email workflow in the backend phase.
          </p>
          <p className="text-base font-medium text-rose-500">
            jinkazamaxui@gmail.com
          </p>
        </div>

        <Card className="rounded-[2rem] border-white/60 bg-white/80 shadow-xl shadow-rose-100/40 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/80 dark:shadow-none">
          <CardContent className="p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="contact-name">Full name</Label>
                <Input
                  id="contact-name"
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, name: event.target.value }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, email: event.target.value }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-phone">Contact number</Label>
                <Input
                  id="contact-phone"
                  required
                  value={form.phone}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, phone: event.target.value }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-message">Message</Label>
                <textarea
                  id="contact-message"
                  required
                  value={form.message}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, message: event.target.value }))
                  }
                  className="min-h-32 w-full rounded-2xl border border-input/80 bg-background/90 px-3 py-3 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-rose-400"
                />
              </div>
              <Button className="w-full rounded-full bg-rose-500 text-white hover:bg-rose-600">
                Submit form
              </Button>
              {submitted ? (
                <p className="text-sm text-emerald-600 dark:text-emerald-300">
                  {submitted}
                </p>
              ) : null}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
