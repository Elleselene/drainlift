import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { Button, Card } from "@/components/dl/primitives";
import { useAppState } from "@/lib/app-state";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign In — DrainLift Monitoring" },
      {
        name: "description",
        content:
          "Sign in to the DrainLift monitoring dashboard for barangay drainage units.",
      },
      { property: "og:title", content: "Sign In — DrainLift" },
      {
        property: "og:description",
        content: "Barangay official access to the DrainLift monitoring dashboard.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { signIn, signedIn, authLoading } = useAppState();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && signedIn) navigate({ to: "/" });
  }, [authLoading, signedIn, navigate]);

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-12">
      {/* Subtle ambient glow behind the login card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-info/10 blur-3xl"
      />

      <div className="dl-fade-up relative w-full max-w-[400px]">
        <div className="mb-7 flex flex-col items-center gap-2.5 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-card/85 shadow-[var(--shadow-card)] ring-1 ring-inset ring-border backdrop-blur-xl">
            <img src="/logo.png" alt="DrainLift logo" className="h-9 w-9 object-contain" />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            <span className="text-primary">Drain</span>
            <span className="text-info">Lift</span>
          </span>
          <p className="text-xs text-muted-foreground">Smart Drainage Waste Monitoring</p>
        </div>

        <Card accent className="p-6 sm:p-7">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-foreground">Welcome back</h1>
            <p className="mt-1 text-xs text-muted-foreground">
              Sign in with your barangay official or admin account
            </p>
          </div>

          <form
            className="mt-6 space-y-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!email.includes("@") || password.length < 6) {
                setError("Enter a valid email and a password of at least 6 characters.");
                return;
              }
              setError("");
              setSubmitting(true);
              const { error: signInError } = await signIn(email, password);
              setSubmitting(false);
              if (signInError) {
                setError(signInError);
                return;
              }
              navigate({ to: "/" });
            }}
          >
            <label className="block">
              <span className="dl-label">Email</span>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-xl bg-background/70 px-3.5 ring-1 ring-inset ring-input transition-all focus-within:bg-background focus-within:ring-2 focus-within:ring-primary/50">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="name@barangay.gov.ph"
                  className="w-full bg-transparent py-2.5 font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground/50"
                />
              </div>
            </label>

            <label className="block">
              <span className="dl-label">Password</span>
              <div className="mt-1.5 flex items-center gap-2.5 rounded-xl bg-background/70 px-3.5 ring-1 ring-inset ring-input transition-all focus-within:bg-background focus-within:ring-2 focus-within:ring-primary/50">
                <Lock className="h-4 w-4 shrink-0 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full bg-transparent py-2.5 font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground/50"
                />
              </div>
            </label>

            {error && (
              <div className="rounded-xl bg-destructive/12 px-3.5 py-2.5 text-xs font-medium text-destructive ring-1 ring-inset ring-destructive/25">
                {error}
              </div>
            )}

            <Button
              variant="primary"
              type="submit"
              className="mt-2 h-11 w-full rounded-xl font-semibold"
              disabled={submitting}
            >
              {submitting ? "Signing in…" : "Sign in"}
              {!submitting && <ArrowRight className="h-4 w-4" />}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
