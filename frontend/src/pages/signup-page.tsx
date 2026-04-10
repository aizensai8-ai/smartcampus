import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { CampusSectionHeading } from "@/components/campus/campus-section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCampus } from "@/context/campus-context";
import { useToast } from "@/context/toast-context";

export function SignupPage() {
  const navigate = useNavigate();
  const { signup } = useCampus();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    email: "",
    password: "",
    usn: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.email || !form.password || !form.usn) {
      setError("Please fill out every field to continue.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");
      await signup(form);
      showToast({
        tone: "success",
        title: "Account created",
        description: "Your Nex Campus account is ready.",
      });
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create account.");
      showToast({
        tone: "error",
        title: "Signup failed",
        description: err instanceof Error ? err.message : "Unable to create account.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-160px)] px-4 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_440px] lg:items-center">
        <div className="space-y-6">
          <CampusSectionHeading
            eyebrow="Create account"
            title="Join Nex Campus"
            description="Create your Nex Campus account with Gmail, password, and USN so the portal stays tied to one student profile."
          />
        </div>

        <Card className="rounded-[2rem] border-white/10 bg-white/5 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl">
          <CardContent className="p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <h2 className="text-3xl font-semibold text-white">Create account</h2>
                <p className="mt-2 text-sm text-slate-300">
                  Use your Gmail and USN to activate your Nex Campus profile.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-email" className="text-slate-200">
                  Gmail
                </Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="name@gmail.com"
                  value={form.email}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, email: event.target.value }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password" className="text-slate-200">
                  Password
                </Label>
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, password: event.target.value }))
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-usn" className="text-slate-200">
                  USN
                </Label>
                <Input
                  id="signup-usn"
                  placeholder="1NC24CS001"
                  value={form.usn}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, usn: event.target.value }))
                  }
                />
              </div>
              {error ? <p className="text-sm text-rose-300">{error}</p> : null}
              <Button
                className="w-full rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating..." : "Create account"}
              </Button>
              <p className="text-center text-sm text-slate-300">
                Already have an account?{" "}
                <Link to="/login" className="font-medium text-cyan-300 hover:underline">
                  Login
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
