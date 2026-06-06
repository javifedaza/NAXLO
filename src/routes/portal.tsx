import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { LogOut, LayoutDashboard, Ticket } from "lucide-react";
import { useEffect } from "react";

export const Route = createFileRoute("/portal")({
  component: PortalLayout,
  head: () => ({ meta: [{ title: "Client Portal — NAXLO" }] }),
});

function PortalLayout() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/login", replace: true });
  }, [loading, user, navigate]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[oklch(0.10_0.04_255)] text-white/60">
        Loading…
      </div>
    );
  }

  const onSignOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/login", replace: true });
  };

  return (
    <div className="min-h-screen bg-[oklch(0.10_0.04_255)] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[oklch(0.10_0.04_255)]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/portal" className="text-sm font-bold uppercase tracking-[0.22em] text-[oklch(0.82_0.15_75)]">
            NAXLO · Portal
          </Link>
          <nav className="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.08em]">
            <Link to="/portal" activeOptions={{ exact: true }}
              activeProps={{ className: "text-[oklch(0.82_0.15_75)]" }}
              className="hidden items-center gap-1.5 rounded-md px-3 py-2 text-white/70 hover:text-white sm:inline-flex">
              <LayoutDashboard className="h-3.5 w-3.5" /> Dashboard
            </Link>
            <Link to="/portal/tickets"
              activeProps={{ className: "text-[oklch(0.82_0.15_75)]" }}
              className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-white/70 hover:text-white">
              <Ticket className="h-3.5 w-3.5" /> Tickets
            </Link>
            <button onClick={onSignOut}
              className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-white/10 px-3 py-2 text-white/70 hover:border-white/25 hover:text-white">
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <Outlet />
      </main>
    </div>
  );
}
