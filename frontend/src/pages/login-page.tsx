import { useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { CampusSectionHeading } from "@/components/campus/campus-section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCampus } from "@/context/campus-context";
import { useToast } from "@/context/toast-context";

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useCampus();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email || !password) {
      setError("Enter both email and password to continue.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError("");
      await login({ email, password });
      showToast({
        tone: "success",
        title: "Welcome back",
        description: "You are now signed in.",
      });
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to log in.");
      showToast({
        tone: "error",
        title: "Login failed",
        description: err instanceof Error ? err.message : "Unable to log in.",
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
            eyebrow="Welcome back"
            title="Sign in to Nex Campus"
            description="This auth flow stays lightweight. Once signed in, your portal access and support requests stay tied to your Nex Campus account."
          />
        </div>

        <Card className="rounded-[2rem] border-white/10 bg-white/5 shadow-[0_24px_70px_-40px_rgba(15,23,42,0.8)] backdrop-blur-xl">
          <CardContent className="p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <h2 className="text-3xl font-semibold text-white">Login</h2>
                <p className="mt-2 text-sm text-slate-300">
                  Access your portal, announcements, and support flow.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-email" className="text-slate-200">
                  Email
                </Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password" className="text-slate-200">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-white"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>
              {error ? <p className="text-sm text-rose-300">{error}</p> : null}
              <Button
                className="w-full rounded-full bg-cyan-400 text-slate-950 hover:bg-cyan-300"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Signing in..." : "Login"}
              </Button>
              <p className="text-center text-sm text-slate-300">
                Don&apos;t have an account?{" "}
                <Link to="/signup" className="font-medium text-cyan-300 hover:underline">
                  Sign up
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
