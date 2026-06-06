import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATEGORIES, PRIORITIES, STATUSES, labelFor } from "@/lib/tickets";

export const Route = createFileRoute("/portal/tickets")({ component: TicketsList });

type Row = {
  id: string; subject: string; category: string; priority: string;
  status: string; updated_at: string;
};

function TicketsList() {
  const [rows, setRows] = useState<Row[] | null>(null);

  useEffect(() => {
    supabase.from("tickets")
      .select("id,subject,category,priority,status,updated_at")
      .order("updated_at", { ascending: false })
      .then(({ data, error }) => {
        if (!error) setRows(data ?? []);
      });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">My Tickets</h1>
          <p className="mt-1 text-sm text-white/55">Track all your support requests.</p>
        </div>
        <Link to="/portal/tickets/new">
          <Button className="bg-[oklch(0.78_0.2_25)] text-white hover:bg-[oklch(0.72_0.22_25)]">
            <Plus className="h-4 w-4" /> New ticket
          </Button>
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
        {rows === null ? (
          <div className="p-8 text-sm text-white/50">Loading…</div>
        ) : rows.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-white/70">No tickets yet.</p>
            <Link to="/portal/tickets/new" className="mt-3 inline-block text-sm text-[oklch(0.82_0.15_75)] hover:underline">
              Open your first ticket →
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-white/5">
            {rows.map((r) => (
              <li key={r.id}>
                <Link to="/portal/tickets/$id" params={{ id: r.id }}
                  className="flex flex-col gap-2 px-5 py-4 transition hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-white">{r.subject}</p>
                    <p className="mt-0.5 text-xs text-white/50">
                      {labelFor(CATEGORIES, r.category)} · {labelFor(PRIORITIES, r.priority)} priority
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="rounded-full border border-white/15 px-2.5 py-1 font-semibold uppercase tracking-wide text-white/70">
                      {labelFor(STATUSES, r.status)}
                    </span>
                    <span className="text-white/40">{new Date(r.updated_at).toLocaleDateString()}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
