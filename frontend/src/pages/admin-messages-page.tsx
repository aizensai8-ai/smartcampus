import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

import { Card, CardContent } from "@/components/ui/card";
import { useCommerce } from "@/context/commerce-context";
import type { SupportMessage } from "@/types/commerce";

export function AdminMessagesPage() {
  const { getSupportMessages, session } = useCommerce();
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setIsLoading(true);
        setError("");
        const nextMessages = await getSupportMessages();
        setMessages(nextMessages);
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
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-rose-500">
            Admin inbox
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight">
            Support messages sent from the storefront
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            This page is only visible to the admin account, so customers never see other
            users&apos; contact details or submitted messages.
          </p>
        </div>

        {isLoading ? (
          <Card className="rounded-[2rem] border-white/60 bg-white/75 dark:border-neutral-800 dark:bg-neutral-950/80">
            <CardContent className="p-8 text-sm text-muted-foreground">
              Loading support messages...
            </CardContent>
          </Card>
        ) : error ? (
          <Card className="rounded-[2rem] border-rose-400/40 bg-rose-500/5 dark:border-rose-500/30">
            <CardContent className="p-8 text-sm text-rose-400">{error}</CardContent>
          </Card>
        ) : messages.length === 0 ? (
          <Card className="rounded-[2rem] border-white/60 bg-white/75 dark:border-neutral-800 dark:bg-neutral-950/80">
            <CardContent className="p-8 text-sm text-muted-foreground">
              No support messages yet.
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5">
            {messages.map((message) => (
              <Card
                key={message.id}
                className="rounded-[2rem] border-white/60 bg-white/75 dark:border-neutral-800 dark:bg-neutral-950/80"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h2 className="text-xl font-semibold">{message.name}</h2>
                      <p className="mt-1 text-sm text-muted-foreground">{message.email}</p>
                      <p className="text-sm text-muted-foreground">{message.phone}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {new Date(message.createdAt).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-foreground/90">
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
