import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { ArrowLeft, Paperclip } from "lucide-react";
import { CATEGORIES, PRIORITIES, STATUSES, labelFor } from "@/lib/tickets";

export const Route = createFileRoute("/portal/tickets/$id")({ component: TicketDetail });

type Ticket = {
  id: string; subject: string; description: string;
  category: string; priority: string; status: string;
  created_at: string; user_id: string;
};
type Msg = { id: string; message: string; author_id: string; created_at: string };
type Att = { id: string; file_name: string; file_path: string; message_id: string | null };

function TicketDetail() {
  const { id } = Route.useParams();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [atts, setAtts] = useState<Att[]>([]);
  const [reply, setReply] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [me, setMe] = useState<string | null>(null);

  const load = async () => {
    const { data: u } = await supabase.auth.getUser();
    setMe(u.user?.id ?? null);
    const [t, m, a] = await Promise.all([
      supabase.from("tickets").select("*").eq("id", id).single(),
      supabase.from("ticket_messages").select("*").eq("ticket_id", id).order("created_at", { ascending: true }),
      supabase.from("attachments").select("id,file_name,file_path,message_id").eq("ticket_id", id),
    ]);
    setTicket((t.data as Ticket | null) ?? null);
    setMsgs((m.data as Msg[] | null) ?? []);
    setAtts((a.data as Att[] | null) ?? []);
  };

  useEffect(() => { load(); /* eslint-disable-next-line */ }, [id]);

  const closeTicket = async () => {
    const { error } = await supabase.from("tickets").update({ status: "closed" }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Ticket closed");
    load();
  };

  const sendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim() || !me) return;
    setLoading(true);
    const { data: inserted, error } = await supabase.from("ticket_messages")
      .insert({ ticket_id: id, author_id: me, message: reply })
      .select("id").single();
    if (error || !inserted) { setLoading(false); return toast.error(error?.message ?? "Failed"); }
    if (file) {
      const path = `${me}/${id}/${Date.now()}-${file.name}`;
      const { error: upErr } = await supabase.storage.from("ticket-attachments").upload(path, file);
      if (!upErr) {
        await supabase.from("attachments").insert({
          ticket_id: id, message_id: inserted.id, uploaded_by: me,
          file_path: path, file_name: file.name, file_size: file.size, mime_type: file.type,
        });
      }
    }
    await supabase.from("tickets").update({ updated_at: new Date().toISOString() }).eq("id", id);
    setReply(""); setFile(null); setLoading(false);
    load();
  };

  const downloadFile = async (path: string, name: string) => {
    const { data, error } = await supabase.storage.from("ticket-attachments").createSignedUrl(path, 60);
    if (error || !data) return toast.error("Could not generate download link");
    const a = document.createElement("a");
    a.href = data.signedUrl; a.download = name; a.target = "_blank";
    document.body.appendChild(a); a.click(); a.remove();
  };

  if (!ticket) return <div className="text-white/55">Loading…</div>;

  const initialAtts = atts.filter((a) => !a.message_id);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link to="/portal/tickets" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/55 hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to tickets
      </Link>

      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold text-white">{ticket.subject}</h1>
            <p className="mt-1 text-xs text-white/50">
              {labelFor(CATEGORIES, ticket.category)} · {labelFor(PRIORITIES, ticket.priority)} priority ·
              opened {new Date(ticket.created_at).toLocaleDateString()}
            </p>
          </div>
          <span className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white/80">
            {labelFor(STATUSES, ticket.status)}
          </span>
        </div>
        <p className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-white/80">{ticket.description}</p>
        {initialAtts.length > 0 && (
          <div className="mt-4 space-y-1">
            {initialAtts.map((a) => (
              <button key={a.id} onClick={() => downloadFile(a.file_path, a.file_name)}
                className="inline-flex items-center gap-1.5 text-xs text-[oklch(0.82_0.15_75)] hover:underline">
                <Paperclip className="h-3 w-3" /> {a.file_name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-3">
        {msgs.map((m) => {
          const mine = m.author_id === me;
          const mAtts = atts.filter((a) => a.message_id === m.id);
          return (
            <div key={m.id}
              className={`rounded-2xl border p-4 ${mine ? "border-[oklch(0.78_0.2_25)]/30 bg-[oklch(0.78_0.2_25)]/[0.06]" : "border-white/10 bg-white/[0.03]"}`}>
              <p className="text-xs text-white/45">
                {mine ? "You" : "NAXLO Support"} · {new Date(m.created_at).toLocaleString()}
              </p>
              <p className="mt-2 whitespace-pre-wrap text-sm text-white/85">{m.message}</p>
              {mAtts.map((a) => (
                <button key={a.id} onClick={() => downloadFile(a.file_path, a.file_name)}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs text-[oklch(0.82_0.15_75)] hover:underline">
                  <Paperclip className="h-3 w-3" /> {a.file_name}
                </button>
              ))}
            </div>
          );
        })}
      </div>

      {ticket.status !== "closed" ? (
        <form onSubmit={sendReply} className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <Textarea required rows={4} value={reply} onChange={(e) => setReply(e.target.value)}
            placeholder="Add a reply…" className="border-white/15 bg-white/[0.04] text-white" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="block text-xs text-white/65 file:mr-3 file:rounded-md file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-white" />
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={closeTicket}
                className="border-white/15 bg-transparent text-white/75 hover:bg-white/5">
                Close ticket
              </Button>
              <Button type="submit" disabled={loading}
                className="bg-[oklch(0.78_0.2_25)] text-white hover:bg-[oklch(0.72_0.22_25)]">
                {loading ? "Sending…" : "Send reply"}
              </Button>
            </div>
          </div>
        </form>
      ) : (
        <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center text-sm text-white/55">
          This ticket is closed.
        </p>
      )}
    </div>
  );
}
