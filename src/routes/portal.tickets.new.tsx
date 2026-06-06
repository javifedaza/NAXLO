import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { CATEGORIES, PRIORITIES } from "@/lib/tickets";

export const Route = createFileRoute("/portal/tickets/new")({ component: NewTicket });

function NewTicket() {
  const navigate = useNavigate();
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>("general_support");
  const [priority, setPriority] = useState<string>("medium");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { data: u } = await supabase.auth.getUser();
    if (!u.user) { setLoading(false); return toast.error("Not signed in"); }

    const { data: ticket, error } = await supabase
      .from("tickets")
      .insert({ user_id: u.user.id, subject, description, category: category as never, priority: priority as never })
      .select("id").single();

    if (error || !ticket) {
      setLoading(false);
      return toast.error(error?.message ?? "Failed to create ticket");
    }

    if (file) {
      const path = `${u.user.id}/${ticket.id}/${Date.now()}-${file.name}`;
      const { error: upErr } = await supabase.storage.from("ticket-attachments").upload(path, file);
      if (upErr) {
        toast.error(`Ticket created, but upload failed: ${upErr.message}`);
      } else {
        await supabase.from("attachments").insert({
          ticket_id: ticket.id, uploaded_by: u.user.id,
          file_path: path, file_name: file.name, file_size: file.size, mime_type: file.type,
        });
      }
    }

    setLoading(false);
    toast.success("Ticket created");
    navigate({ to: "/portal/tickets/$id", params: { id: ticket.id } });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link to="/portal/tickets" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/55 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to tickets
      </Link>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white">Open a new ticket</h1>
        <p className="mt-1 text-sm text-white/55">Describe the issue and our team will respond shortly.</p>
      </div>
      <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
        <div>
          <label className="text-sm text-white/75">Subject</label>
          <Input required value={subject} onChange={(e) => setSubject(e.target.value)}
            className="mt-2 border-white/15 bg-white/[0.04] text-white" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm text-white/75">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className="mt-2 flex h-9 w-full rounded-md border border-white/15 bg-[oklch(0.14_0.04_255)] px-3 text-sm text-white">
              {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm text-white/75">Priority</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}
              className="mt-2 flex h-9 w-full rounded-md border border-white/15 bg-[oklch(0.14_0.04_255)] px-3 text-sm text-white">
              {PRIORITIES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="text-sm text-white/75">Description</label>
          <Textarea required rows={6} value={description} onChange={(e) => setDescription(e.target.value)}
            className="mt-2 border-white/15 bg-white/[0.04] text-white" />
        </div>
        <div>
          <label className="text-sm text-white/75">Attachment (optional)</label>
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            className="mt-2 block w-full text-sm text-white/70 file:mr-3 file:rounded-md file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-white" />
        </div>
        <Button type="submit" disabled={loading}
          className="w-full bg-[oklch(0.78_0.2_25)] text-white hover:bg-[oklch(0.72_0.22_25)]">
          {loading ? "Submitting…" : "Submit ticket"}
        </Button>
      </form>
    </div>
  );
}
