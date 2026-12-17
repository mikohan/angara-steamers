"use client";

// Website chat window (Vlad, Dec 16, 2026). The answers come from the same sales agent as Instagram
// and texts (see app/api/chat/actions.ts). Plain style: page background, a border, button-blue icons.

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle, Send, X } from "lucide-react";
import { ChatMessage, pollChat, sendChat, startChat } from "@/app/api/chat/actions";
import { TextConsent } from "@/components/common/LeadExtras";
import { cn } from "@/lib/utils";

function push(data: Record<string, unknown>) {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(data);
}

const fmtPhone = (v: string) => {
  let d = v.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
  d = d.slice(0, 10);
  return d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d ? `(${d}` : "";
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(false);
  const [show, setShow] = useState(true);
  const [last4, setLast4] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [pending, setPending] = useState<string[]>([]); // sent, not yet back from GHL
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  const refresh = useCallback(async () => {
    const r = await pollChat().catch(() => null);
    if (!r) return;
    setActive(r.active);
    setShow(r.show);
    setLast4(r.last4);
    if (r.show) {
      setMessages(r.messages);
      setPending((p) => p.filter((t) => !r.messages.some((m) => m.from === "me" && m.text === t)));
    }
  }, []);

  // Restore a chat after a page change or refresh.
  useEffect(() => {
    refresh();
  }, [refresh]);

  // While the window is open, check for answers every 3 seconds.
  useEffect(() => {
    if (!open || !active || !show) return;
    const t = setInterval(refresh, 3000);
    return () => clearInterval(t);
  }, [open, active, show, refresh]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, pending, open]);

  const waiting = pending.length > 0 || (messages.length > 0 && messages[messages.length - 1].from === "me");

  const start = async () => {
    setSending(true);
    setError("");
    const eventId = `chat_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const r = await startChat({ name, phone, message: text, eventId }).catch(() => ({ ok: false, error: "send" }) as const);
    setSending(false);
    if (!r.ok) {
      setError(
        r.error === "phone"
          ? "Please check your phone number."
          : "It did not send. Please call or text (213) 759-0708.",
      );
      return;
    }
    const nm = name.trim().split(/\s+/);
    push({ event: "chat_started", event_id: eventId, first_name: nm[0] || "", form: "website chat" });
    setActive(true);
    setShow(!!r.show);
    setLast4(r.last4 || "");
    setPending([text.trim()]);
    setText("");
  };

  const send = async () => {
    const t = text.trim();
    if (!t) return;
    setSending(true);
    setError("");
    setPending((p) => [...p, t]);
    setText("");
    const r = await sendChat(t).catch(() => ({ ok: false }));
    setSending(false);
    if (!r.ok) {
      setPending((p) => p.filter((x) => x !== t));
      setText(t);
      setError("It did not send. Please try again.");
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          data-chat-button
          onClick={() => {
            setOpen(true);
            push({ event: "chat_open" });
          }}
          className="fixed left-4 bottom-4 md:left-8 md:bottom-8 z-50 flex items-center gap-2 rounded-full bg-primary px-5 h-14 font-bold text-white shadow-xl transition hover:bg-primary/90 active:scale-95 cursor-pointer"
          aria-label="Open chat"
        >
          <MessageCircle className="h-6 w-6" />
          Text us
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-label="Chat with Angara Steamers"
          className="fixed z-50 inset-x-2 bottom-2 md:inset-x-auto md:left-8 md:bottom-8 md:w-[380px] flex h-[min(600px,85dvh)] flex-col overflow-hidden rounded-2xl border border-muted/30 bg-background shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 border-b border-muted/20 px-4 py-3">
            <div>
              <p className="font-bold leading-tight">Angara Steamers</p>
              <p className="text-small text-muted">Most answers in a minute or two</p>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted/10 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-2 overflow-y-auto px-4 py-4">
            <Bubble from="us" text="Hi! Ask us about prices or pick a time. We answer here and by text." />
            {active && !show ? (
              <Bubble
                from="us"
                text={`Thanks! We sent our answer by text to your phone ending in ${last4}.`}
              />
            ) : (
              <>
                {messages.map((m) => (
                  <Bubble key={m.id} from={m.from} text={m.text} images={m.images} />
                ))}
                {pending.map((t, i) => (
                  <Bubble key={`p${i}`} from="me" text={t} />
                ))}
                {active && waiting && (
                  <div className="flex items-center gap-2 text-small text-muted">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" /> Typing...
                  </div>
                )}
              </>
            )}
          </div>

          <div className="border-t border-muted/20 p-3 space-y-2">
            {!active ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  start();
                }}
                className="space-y-2"
              >
                <div className="grid grid-cols-2 gap-2">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="h-11 w-full rounded-xl border border-muted/30 bg-background px-3 text-small outline-none focus:border-primary"
                  />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(fmtPhone(e.target.value))}
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Phone"
                    className="h-11 w-full rounded-xl border border-muted/30 bg-background px-3 text-small outline-none focus:border-primary"
                  />
                </div>
                <MessageBox value={text} onChange={setText} sending={sending} disabled={!name.trim() || phone.replace(/\D/g, "").length !== 10} />
                <div className="text-small leading-snug">
                  <TextConsent />
                </div>
              </form>
            ) : show ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send();
                }}
              >
                <MessageBox value={text} onChange={setText} sending={sending} disabled={false} />
              </form>
            ) : (
              <p className="text-center text-small text-muted">Reply to our text to keep talking.</p>
            )}
            {error && <p className="text-small font-semibold text-red-600">{error}</p>}
          </div>
        </div>
      )}
    </>
  );
}

function MessageBox({
  value,
  onChange,
  sending,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  sending: boolean;
  disabled: boolean;
}) {
  return (
    <div className="flex items-end gap-2">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            e.currentTarget.form?.requestSubmit();
          }
        }}
        rows={1}
        maxLength={600}
        required
        placeholder="Type your message"
        className="max-h-28 min-h-11 flex-1 resize-none rounded-xl border border-muted/30 bg-background px-3 py-2.5 text-small outline-none focus:border-primary"
      />
      <button
        type="submit"
        disabled={sending || disabled || !value.trim()}
        aria-label="Send"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white transition hover:bg-primary/90 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
      >
        {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
      </button>
    </div>
  );
}

function Bubble({ from, text, images = [] }: { from: "me" | "us"; text: string; images?: string[] }) {
  return (
    <div className={cn("flex", from === "me" ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-small",
          from === "me" ? "bg-primary text-white rounded-br-md" : "border border-muted/30 rounded-bl-md",
        )}
      >
        {images.map((u) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={u} src={u} alt="" className="mb-1 max-h-60 w-full rounded-lg object-contain" />
        ))}
        {text}
      </div>
    </div>
  );
}
