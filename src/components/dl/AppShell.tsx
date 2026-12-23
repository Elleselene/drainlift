import { useEffect, useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Bell,
  CircleHelp,
  Info,
  LogOut,
  Moon,
  Sun,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppState } from "@/lib/app-state";
import { initialsOf } from "@/lib/drainlift";
import { StatusPill } from "./primitives";

// Polls GET /api/notification every 5s so the live alert badge stays accurate across pages.
function useHasPendingAlert() {
  const [pending, setPending] = useState(0);
  useEffect(() => {
    let cancelled = false;
    const check = () => {
      fetch("/api/notification")
        .then((res) => res.json())
        .then((data) => {
          if (!cancelled) setPending(data.notificationStatus === "SENT" ? 1 : 0);
        })
        .catch(() => {
          /* ignore transient poll error */
        });
    };
    check();
    const id = setInterval(check, 5000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);
  return pending;
}

const navGroups = [
  {
    label: "Main",
    items: [
      { to: "/", label: "Dashboard", shortLabel: "Home", icon: BarChart3, badge: 1 },
      { to: "/notifications", label: "Notifications", shortLabel: "Alerts", icon: Bell },
    ],
  },
  {
    label: "System",
    items: [
      { to: "/about", label: "About Us", shortLabel: "About", icon: Info },
      { to: "/faq", label: "FAQ", shortLabel: "FAQ", icon: CircleHelp },
      { to: "/profile", label: "Profile", shortLabel: "Profile", icon: User },
    ],
  },
] as const;

const mobileNavItems = [...navGroups[0].items, ...navGroups[1].items];

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5 px-5 py-5 transition-opacity hover:opacity-90">
      <img
        src="/logo.png"
        alt="DrainLift logo"
        className="h-9 w-9 shrink-0 rounded-xl object-contain"
      />
      <span className="truncate text-xl font-bold tracking-tight">
        <span className="text-primary">Drain</span>
        <span className="text-info">Lift</span>
      </span>
    </Link>
  );
}

function ThemeSwitch({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useAppState();
  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary/75 text-muted-foreground ring-1 ring-inset ring-border transition-colors hover:bg-muted hover:text-foreground"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="grid w-full grid-cols-2 items-center gap-1 rounded-full bg-secondary/70 p-1 text-xs font-medium ring-1 ring-inset ring-border transition-colors hover:ring-border-strong"
    >
      <span
        className={cn(
          "flex items-center justify-center gap-1.5 rounded-full py-1.5 transition-all duration-200",
          theme === "light"
            ? "bg-card text-foreground shadow-sm ring-1 ring-inset ring-border"
            : "text-muted-foreground",
        )}
      >
        <Sun className="h-3.5 w-3.5" />
        Light
      </span>
      <span
        className={cn(
          "flex items-center justify-center gap-1.5 rounded-full py-1.5 transition-all duration-200",
          theme === "dark"
            ? "bg-card text-foreground shadow-sm ring-1 ring-inset ring-border"
            : "text-muted-foreground",
        )}
      >
        <Moon className="h-3.5 w-3.5" />
        Dark
      </span>
    </button>
  );
}

function SidebarBody({ pending }: { pending: number }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { signOut, profile } = useAppState();
  const navigate = useNavigate();

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground backdrop-blur-xl">
      <Brand />

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-2">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="dl-label px-3 pb-2">{group.label}</p>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const active = pathname === item.to;
                const Icon = item.icon;
                const badge = "badge" in item && item.badge ? pending : 0;
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={cn(
                        "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                        active
                          ? "bg-primary/12 text-primary ring-1 ring-inset ring-primary/20"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                      )}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary" />
                      )}
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="min-w-0 flex-1 truncate">{item.label}</span>
                      {badge > 0 && (
                        <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-destructive px-1.5 font-mono text-[10.5px] font-semibold tabular-nums text-destructive-foreground">
                          {badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="space-y-3 p-3.5">
        <ThemeSwitch />

        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 rounded-2xl bg-card/75 p-2.5 ring-1 ring-inset ring-border">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-info to-primary font-mono text-xs font-bold text-primary-foreground">
            {initialsOf(profile.name || "Admin")}
          </span>
          <Link to="/profile" className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{profile.name || "Admin"}</p>
            <p className="truncate text-[11px] text-muted-foreground">{profile.role || "Operator"}</p>
          </Link>
          <button
            type="button"
            aria-label="Log out"
            onClick={() => {
              void signOut();
              navigate({ to: "/login" });
            }}
            className="shrink-0 rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/15 hover:text-destructive"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function MobileBottomNav({ pending }: { pending: number }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 pt-1 lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="dl-surface mx-auto grid max-w-md grid-cols-5 items-center rounded-2xl border border-border p-1.5 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.35)]">
        {mobileNavItems.map((item) => {
          const active = pathname === item.to;
          const Icon = item.icon;
          const badge = "badge" in item && item.badge ? pending : 0;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "relative flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[10px] font-medium transition-all duration-150",
                active
                  ? "bg-primary/14 text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="relative">
                <Icon className="h-[18px] w-[18px]" />
                {badge > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-destructive" />
                  </span>
                )}
              </span>
              <span className="truncate">{item.shortLabel}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const { signedIn, authLoading, demoMode } = useAppState();
  const navigate = useNavigate();
  const pending = useHasPendingAlert();

  useEffect(() => {
    if (!authLoading && !signedIn) navigate({ to: "/login" });
  }, [authLoading, signedIn, navigate]);

  return (
    <div className="flex min-h-screen w-full">
      {/* Desktop frosted sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-sidebar-border lg:block">
        <SidebarBody pending={pending} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Seamless translucent top bar */}
        <header className="sticky top-0 z-30 border-b border-border bg-surface backdrop-blur-xl">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <Link to="/" className="shrink-0 lg:hidden">
                <img
                  src="/logo.png"
                  alt="DrainLift"
                  className="h-8 w-8 rounded-lg object-contain"
                />
              </Link>
              <div className="min-w-0">
                <h1 className="truncate text-[15px] font-bold tracking-tight text-foreground sm:text-lg">
                  {title}
                </h1>
                <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {demoMode && (
                <StatusPill tone="warning" className="hidden sm:inline-flex">
                  Demo Mode
                </StatusPill>
              )}
              {actions}
              <div className="lg:hidden">
                <ThemeSwitch compact />
              </div>
            </div>
          </div>
        </header>

        {/* Page body with generous mobile bottom padding for floating nav */}
        <main className="mx-auto min-w-0 w-full max-w-7xl flex-1 px-4 pb-28 pt-5 sm:px-6 sm:pt-6 lg:px-8 lg:pb-10">
          <div className="dl-fade-up">{children}</div>
        </main>
      </div>

      {/* Floating mobile bottom navigation */}
      <MobileBottomNav pending={pending} />
    </div>
  );
}
