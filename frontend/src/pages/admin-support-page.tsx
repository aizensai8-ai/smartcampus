import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import { Card, CardContent } from "@/components/ui/card";
import { HealthcareSectionHeading } from "@/components/healthcare/section-heading";
import { useHealthcare } from "@/context/healthcare-context";
import type { SupportMessage } from "@/types/healthcare";

export function AdminSupportPage() {
  const { getSupportMessages, session } = useHealthcare();
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        setError("");
        setMessages(await getSupportMessages());
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load support inbox.");
      } finally {
        setIsLoading(false);
      }
    };

    if (session.isAuthenticated && session.role === "admin") {
      void load();
    } else {
      setIsLoading(false);
    }
  }, [getSupportMessages, session.isAuthenticated, session.role]);

  if (!session.isAuthenticated || session.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return (
    <section className="min-h-[calc(100vh-160px)] px-4 py-16 md:py-20">
      <div className="mx-auto max-w-6xl space-y-8">
        <HealthcareSectionHeading
          eyebrow="Support inbox"
          title="Messages from patients and families"
          description="This inbox keeps the care desk credible by showing support requests in a clean, private staff view."
        />

        {isLoading ? (
          <Card className="rounded-[2rem] border-white/10 bg-white/5">
            <CardContent className="p-8 text-sm text-slate-300">
              Loading support messages...
            </CardContent>
          </Card>
        ) : error ? (
          <Card className="rounded-[2rem] border-rose-400/20 bg-rose-500/10">
            <CardContent className="p-8 text-sm text-rose-200">{error}</CardContent>
          </Card>
        ) : messages.length === 0 ? (
          <Card className="rounded-[2rem] border-white/10 bg-white/5">
            <CardContent className="p-8 text-sm text-slate-300">No support messages yet.</CardContent>
          </Card>
        ) : (
          <div className="grid gap-5">
            {messages.map((message) => (
              <Card
                key={message.id}
                className="rounded-[2rem] border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h2 className="text-xl font-semibold text-white">{message.name}</h2>
                      <p className="mt-1 text-sm text-slate-300">{message.subject}</p>
                      <p className="text-sm text-slate-400">{message.email}</p>
                      <p className="text-sm text-slate-400">{message.phone}</p>
                    </div>
                    <p className="text-sm text-slate-400">
                      {new Date(message.createdAt).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-slate-200">
                    {message.message}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
