import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Seamless reusable UI primitives for DrainLift.

export function Card({
  className,
  children,
  accent = false,
  interactive = false,
}: {
  className?: string;
  children: ReactNode;
  accent?: boolean;
  interactive?: boolean;
}) {
  return (
    <div
      className={cn(
        "dl-surface rounded-2xl border border-border transition-[transform,box-shadow,border-color] duration-200",
        accent && "dl-accent-top",
        interactive &&
          "hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-card-hover)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-foreground",
        className,
      )}
    >
      <span className="h-4 w-1 rounded-full bg-gradient-to-b from-primary to-info" />
      {children}
    </h2>
  );
}

type Tone = "primary" | "info" | "warning" | "danger" | "muted";

const toneClasses: Record<Tone, string> = {
  primary: "bg-primary/12 text-primary ring-1 ring-inset ring-primary/25",
  info: "bg-info/12 text-info ring-1 ring-inset ring-info/25",
  warning: "bg-warning/14 text-warning ring-1 ring-inset ring-warning/25",
  danger: "bg-destructive/14 text-destructive ring-1 ring-inset ring-destructive/25",
  muted: "bg-muted text-muted-foreground ring-1 ring-inset ring-border",
};

export function StatusPill({
  tone = "primary",
  children,
  dot = true,
  pulse = false,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  dot?: boolean;
  pulse?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-wider uppercase",
        toneClasses[tone],
        className,
      )}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          {pulse && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-65" />
          )}
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      )}
      {children}
    </span>
  );
}

export function InfoCard({
  label,
  value,
  icon,
  className,
}: {
  label: string;
  value: string;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <Card accent interactive className={cn("p-4 sm:p-5", className)}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <p className="dl-label">{label}</p>
          <p className="mt-1.5 truncate font-mono text-base font-semibold tracking-tight text-foreground sm:text-[17px]">
            {value}
          </p>
        </div>
        {icon && (
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary/80 text-muted-foreground">
            {icon}
          </span>
        )}
      </div>
    </Card>
  );
}

export function StatCard({
  value,
  label,
  icon,
  tone = "info",
}: {
  value: ReactNode;
  label: string;
  icon: ReactNode;
  tone?: Tone;
}) {
  return (
    <Card interactive className="p-4 sm:p-5">
      <div className="flex items-center gap-4">
        <span
          className={cn(
            "grid h-12 w-12 shrink-0 place-items-center rounded-2xl",
            toneClasses[tone],
          )}
        >
          {icon}
        </span>
        <div className="min-w-0">
          <p className="font-mono text-2xl leading-none font-bold tracking-tight tabular-nums text-foreground">
            {value}
          </p>
          <p className="mt-1.5 truncate text-xs font-medium text-muted-foreground">{label}</p>
        </div>
      </div>
    </Card>
  );
}

export function Button({
  children,
  onClick,
  variant = "default",
  className,
  type = "button",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "default" | "primary" | "danger" | "ghost" | "info";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const variants: Record<string, string> = {
    default:
      "bg-secondary/80 text-secondary-foreground ring-1 ring-inset ring-border hover:bg-muted hover:ring-border-strong",
    primary:
      "bg-primary/14 text-primary ring-1 ring-inset ring-primary/30 hover:bg-primary/22",
    info: "bg-info/14 text-info ring-1 ring-inset ring-info/30 hover:bg-info/22",
    danger:
      "bg-destructive/14 text-destructive ring-1 ring-inset ring-destructive/30 hover:bg-destructive/22",
    ghost: "bg-transparent text-muted-foreground hover:bg-muted/70 hover:text-foreground",
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-45",
        variants[variant],
        className,
      )}
    >
      {children}
    </button>
  );
}

export function FillBar({ level, className }: { level: number; className?: string }) {
  const clamped = Math.min(100, Math.max(0, level));
  const tone =
    clamped >= 90
      ? "bg-gradient-to-r from-destructive/90 to-destructive"
      : clamped >= 70
        ? "bg-gradient-to-r from-warning/90 to-warning"
        : "bg-gradient-to-r from-primary/85 to-info";
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-secondary", className)}>
      <div
        className={cn("h-full rounded-full transition-all duration-700 ease-out", tone)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
