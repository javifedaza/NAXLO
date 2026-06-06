import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[oklch(0.10_0.04_255)] text-white">
      <div className="mx-auto flex min-h-screen max-w-md flex-col px-5 py-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/60 transition hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to NAXLO
        </Link>
        <div className="my-auto rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md shadow-[0_30px_80px_-40px_oklch(0.62_0.22_25/0.4)]">
          <h1 className="text-2xl font-semibold tracking-tight text-[oklch(0.85_0.15_75)]">
            {title}
          </h1>
          {subtitle && <p className="mt-2 text-sm text-white/60">{subtitle}</p>}
          <div className="mt-6">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-white/60">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
