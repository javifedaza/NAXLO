import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import {
  Headphones,
  MessageCircle,
  X,
  Send,
  Ticket,
  UserRound,
  Cloud,
  Monitor,
  Network,
  CalendarClock,
  Mail,
} from "lucide-react";
import { cn } from "@/lib/utils";
import supportAvatar from "@/assets/support-avatar.png";

type Msg = { role: "bot" | "user"; content: React.ReactNode };

const quickActions = [
  { id: "ticket", label: "Open a Support Ticket", icon: Ticket },
  { id: "agent", label: "Talk to an Agent", icon: UserRound },
  { id: "m365", label: "Microsoft 365 Support", icon: Monitor },
  { id: "remote", label: "Remote Assistance", icon: Headphones },
  { id: "cloud", label: "Cloud & Networking Questions", icon: Network },
  { id: "consult", label: "Schedule a Consultation", icon: CalendarClock },
] as const;

type QuickId = (typeof quickActions)[number]["id"];

const responses: Record<QuickId, React.ReactNode> = {
  ticket: (
    <>
      Great — the fastest way to get tracked support is to open a ticket in our Client Portal.{" "}
      <Link to="/portal/tickets/new" className="font-medium text-[var(--gold)] underline-offset-2 hover:underline">
        Create a ticket
      </Link>{" "}
      or{" "}
      <Link to="/login" className="font-medium text-[var(--gold)] underline-offset-2 hover:underline">
        sign in
      </Link>{" "}
      first.
    </>
  ),
  agent: (
    <>
      A NAXLO specialist can call you back the same business day. Email{" "}
      <a href="mailto:info@naxlo.ca" className="font-medium text-[var(--gold)] underline-offset-2 hover:underline">
        info@naxlo.ca
      </a>{" "}
      or call <a href="tel:+18198158650" className="font-medium text-[var(--gold)] underline-offset-2 hover:underline">819-815-8650</a>.
    </>
  ),
  m365: (
    <>
      We cover full Microsoft 365 administration — tenants, Exchange, Teams, SharePoint, MFA, licensing.
      Open a ticket and tag it “M365” and our team will pick it up.
    </>
  ),
  remote: (
    <>
      Remote sessions are available Mon–Fri, 8am–8pm ET. Open a ticket marked “Remote Assistance” and an
      engineer will connect with you securely.
    </>
  ),
  cloud: (
    <>
      Happy to help with Azure, networking, VPN, firewalls or Wi-Fi. Tell us a bit more in a ticket, or
      schedule a consultation and we’ll scope it together.
    </>
  ),
  consult: (
    <>
      Let’s set up a free 30-minute consultation. Send your availability to{" "}
      <a href="mailto:info@naxlo.ca" className="font-medium text-[var(--gold)] underline-offset-2 hover:underline">
        info@naxlo.ca
      </a>{" "}
      or use the contact form on the homepage.
    </>
  ),
};

function smartReply(text: string): React.ReactNode {
  const q = text.toLowerCase();
  if (/(ticket|issue|problem|broken|down)/.test(q)) return responses.ticket;
  if (/(agent|human|call|phone|talk)/.test(q)) return responses.agent;
  if (/(365|outlook|teams|sharepoint|exchange|microsoft)/.test(q)) return responses.m365;
  if (/(remote|connect|screen)/.test(q)) return responses.remote;
  if (/(cloud|azure|network|vpn|firewall|wifi|wi-fi)/.test(q)) return responses.cloud;
  if (/(consult|meeting|schedule|quote|price)/.test(q)) return responses.consult;
  if (/(email|mail|contact)/.test(q))
    return (
      <>
        You can reach us anytime at{" "}
        <a href="mailto:info@naxlo.ca" className="font-medium text-[var(--gold)] underline-offset-2 hover:underline">
          info@naxlo.ca
        </a>
        .
      </>
    );
  return (
    <>
      Thanks for reaching out. A NAXLO specialist will follow up shortly — in the meantime you can{" "}
      <Link to="/portal/tickets/new" className="font-medium text-[var(--gold)] underline-offset-2 hover:underline">
        open a ticket
      </Link>{" "}
      or email{" "}
      <a href="mailto:info@naxlo.ca" className="font-medium text-[var(--gold)] underline-offset-2 hover:underline">
        info@naxlo.ca
      </a>
      .
    </>
  );
}

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      content: (
        <>
          Hi! I’m the NAXLO support assistant. How can I help you today? Pick a quick option below or
          type your question.
        </>
      ),
    },
  ]);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  function pushUser(content: string) {
    setMessages((m) => [...m, { role: "user", content }]);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", content: smartReply(content) }]);
    }, 350);
  }

  function pickQuick(id: QuickId, label: string) {
    setMessages((m) => [
      ...m,
      { role: "user", content: label },
      { role: "bot", content: responses[id] },
    ]);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    pushUser(text);
    setInput("");
  }

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close support assistant" : "Open support assistant"}
        className={cn(
          "fixed bottom-6 right-6 z-[60] flex h-20 w-20 items-center justify-center rounded-full",
          "bg-gradient-to-br from-[oklch(0.22_0.08_260)] to-[oklch(0.12_0.05_260)]",
          "text-white shadow-[0_18px_50px_-12px_rgba(0,0,0,0.55)] ring-1 ring-white/10",
          "transition-transform hover:scale-105 active:scale-95",
        )}
      >
        <span className="absolute -inset-1.5 -z-10 rounded-full bg-[var(--gold)] opacity-30 blur-lg" />
        {open ? (
          <X className="h-7 w-7" />
        ) : (
          <div className="relative">
            <img
              src={supportAvatar}
              alt="NAXLO support specialist"
              width={80}
              height={80}
              loading="lazy"
              className="h-[72px] w-[72px] rounded-full object-cover ring-2 ring-[var(--gold)]/40"
            />
            <span className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-2 ring-[oklch(0.12_0.05_260)]" />
          </div>
        )}
      </button>

      {/* Panel */}
      <div
        className={cn(
          "fixed bottom-24 right-5 z-[60] w-[calc(100vw-2.5rem)] max-w-sm origin-bottom-right",
          "overflow-hidden rounded-2xl border border-white/10 bg-[oklch(0.10_0.04_260)] text-white shadow-2xl",
          "transition-all duration-200",
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-3 scale-95 opacity-0",
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-[oklch(0.18_0.07_260)] to-[oklch(0.10_0.04_260)] px-4 py-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[var(--gold)]/15 ring-1 ring-[var(--gold)]/30">
            <Headphones className="h-5 w-5 text-[var(--gold)]" />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[oklch(0.10_0.04_260)]" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">NAXLO Support Assistant</div>
            <div className="flex items-center gap-1.5 text-[11px] text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Online · Typically replies in minutes
            </div>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollerRef} className="max-h-[55vh] min-h-[280px] space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((m, i) => (
            <div key={i} className={cn("flex gap-2", m.role === "user" ? "justify-end" : "justify-start")}>
              {m.role === "bot" && (
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--gold)]/15 ring-1 ring-[var(--gold)]/30">
                  <Headphones className="h-3.5 w-3.5 text-[var(--gold)]" />
                </div>
              )}
              <div
                className={cn(
                  "max-w-[78%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                  m.role === "bot"
                    ? "rounded-tl-sm bg-white/[0.06] text-white/90"
                    : "rounded-tr-sm bg-[var(--gold)] text-[oklch(0.18_0.04_260)]",
                )}
              >
                {m.content}
              </div>
            </div>
          ))}

          {/* Quick actions — show with first bot message */}
          {messages.length <= 2 && (
            <div className="grid grid-cols-1 gap-1.5 pt-1 sm:grid-cols-2">
              {quickActions.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => pickQuick(q.id, q.label)}
                  className="group flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-left text-xs text-white/85 transition hover:border-[var(--gold)]/40 hover:bg-[var(--gold)]/10"
                >
                  <q.icon className="h-3.5 w-3.5 shrink-0 text-[var(--gold)]" />
                  <span className="truncate">{q.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Composer */}
        <form onSubmit={submit} className="border-t border-white/10 bg-[oklch(0.08_0.04_260)] p-2.5">
          <div className="flex items-center gap-2 rounded-xl bg-white/[0.06] px-3 py-1.5 ring-1 ring-white/10 focus-within:ring-[var(--gold)]/50">
            <MessageCircle className="h-4 w-4 text-white/40" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              className="flex-1 bg-transparent py-1.5 text-sm text-white placeholder:text-white/40 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--gold)] text-[oklch(0.18_0.04_260)] transition disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-2 flex items-center justify-between px-1 text-[10px] text-white/40">
            <span>Powered by NAXLO</span>
            <a href="mailto:info@naxlo.ca" className="inline-flex items-center gap-1 hover:text-white/70">
              <Mail className="h-3 w-3" />
              <span>info@naxlo.ca</span>
            </a>
          </div>
        </form>
      </div>
    </>
  );
}
