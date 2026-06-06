import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { Plus, Ticket, Monitor, Mail } from "lucide-react";

export const Route = createFileRoute("/portal/")({ component: PortalDashboard });

const cards = [
  { to: "/portal/tickets/new", icon: Plus, title: "Open Ticket", desc: "Submit a new support request" },
  { to: "/portal/tickets", icon: Ticket, title: "My Tickets", desc: "View your tickets and replies" },
  { href: "https://get.teamviewer.com/", icon: Monitor, title: "Remote Support", desc: "Launch a remote session" },
  { href: "mailto:info@naxlo.ca", icon: Mail, title: "Contact Support", desc: "Email our team directly" },
];

function PortalDashboard() {
  const { user } = useAuth();
  const name = (user?.user_metadata?.full_name as string | undefined) ?? user?.email;
  return (
    <div className="space-y-8">
      <section>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[oklch(0.72_0.22_25)]">
          Welcome
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Hello, {name}
        </h1>
        <p className="mt-2 max-w-2xl text-white/60">
          Get help fast — open a ticket, follow up on existing requests, or reach our support team.
        </p>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ to, href, icon: Icon, title, desc }) => {
          const Inner = (
            <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-[oklch(0.78_0.2_25)]/40 hover:bg-white/[0.06]">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[oklch(0.78_0.2_25)]/15 text-[oklch(0.85_0.18_75)]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">{title}</h3>
              <p className="mt-1 text-sm text-white/55">{desc}</p>
            </div>
          );
          return to ? (
            <Link key={title} to={to}>{Inner}</Link>
          ) : (
            <a key={title} href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {Inner}
            </a>
          );
        })}
      </section>
    </div>
  );
}
