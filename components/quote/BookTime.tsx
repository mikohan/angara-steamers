"use client";

// "Pick your time" step of the price calculator (Vlad, Dec 16, 2026).
// Shown after the price is locked (the lead is already saved), so nothing is lost if they stop here.
// Free times come from the Google Calendar through n8n, with the DM agent's rules.
// Exact start time with a little room: "Arrives 9:00 to 9:30 AM".

import { useEffect, useMemo, useState } from "react";
import { CalendarCheck, Check, Clock, Loader2, MapPin } from "lucide-react";
import { QuoteInput } from "@/lib/quote";
import { FreeTime, bookTime, getFreeTimes } from "@/app/api/quote/booking";
import { cn } from "@/lib/utils";

export interface Booker {
  name: string;
  phone: string;
  photos: number;
  notes: string;
}

const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function dayParts(date: string) {
  const [y, m, d] = date.split("-").map(Number);
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return { wd: WD[wd], mo: MO[m - 1], d };
}

function clock(hhmm: string, plusMin = 0) {
  const [h0, m0] = hhmm.split(":").map(Number);
  const t = h0 * 60 + m0 + plusMin;
  const h = Math.floor(t / 60);
  const m = t % 60;
  return { text: `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")}`, ampm: h < 12 ? "AM" : "PM" };
}

export const arrival = (hhmm: string) => {
  const a = clock(hhmm);
  const b = clock(hhmm, 30);
  return a.ampm === b.ampm ? `${a.text} to ${b.text} ${b.ampm}` : `${a.text} ${a.ampm} to ${b.text} ${b.ampm}`;
};

const longDay = (date: string) => {
  const p = dayParts(date);
  return `${p.wd}, ${p.mo} ${p.d}`;
};

function push(data: Record<string, unknown>) {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(data);
}

export function BookTime({ input, total, who }: { input: QuoteInput; total: number; who: Booker }) {
  const [times, setTimes] = useState<FreeTime[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [day, setDay] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [address, setAddress] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [booked, setBooked] = useState<{ date: string; time: string } | null>(null);

  const load = async () => {
    setTimes(null);
    setFailed(false);
    const res = await getFreeTimes(input).catch(() => ({ ok: false, times: [] as FreeTime[] }));
    if (!res.ok) setFailed(true);
    setTimes(res.times);
    setDay((d) => (res.times.some((t) => t.date === d) ? d : res.times[0]?.date || ""));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const days = useMemo(() => {
    const m = new Map<string, FreeTime[]>();
    for (const t of times || []) m.set(t.date, [...(m.get(t.date) || []), t]);
    return [...m.entries()];
  }, [times]);
  const dayTimes = days.find(([d]) => d === day)?.[1] || [];

  const book = async () => {
    if (!day || !time) return;
    setSending(true);
    setError("");
    const res = await bookTime({ quote: input, ...who, address, date: day, time }).catch(() => ({
      ok: false as const,
      reason: "error" as const,
    }));
    setSending(false);
    if (res.ok) {
      push({ event: "booking_made", value: total, currency: "USD", source: "price calculator" });
      setBooked({ date: day, time });
      return;
    }
    if (res.reason === "taken") {
      setError("Someone just took that time. Please pick another one.");
      setTime("");
      load();
    } else if (res.reason === "address") {
      setError("Please write your full street address, like 1234 Main St, Los Angeles.");
    } else {
      setError("It did not go through. We will text you to pick a time.");
    }
  };

  if (booked) {
    return (
      <div className="space-y-3 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-price-green">
          <CalendarCheck className="h-7 w-7 text-price-green" />
        </div>
        <h3 className="text-title font-bold">You are booked!</h3>
        <p className="text-muted">
          <span className="font-semibold text-foreground">{longDay(booked.date)}</span>
          <br />
          Your technician arrives {arrival(booked.time)}.
        </p>
        <p className="text-small text-muted">We will text you to confirm. Pay after the job.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 text-left">
      <div className="flex items-center gap-2">
        <Clock className="h-5 w-5 text-primary" />
        <h4 className="text-body font-bold">Pick your time now</h4>
      </div>

      {times === null ? (
        <div className="flex items-center gap-2 text-small text-muted">
          <Loader2 className="h-4 w-4 animate-spin" /> Checking our calendar...
        </div>
      ) : failed || days.length === 0 ? (
        <p className="text-small text-muted">We will text you soon with open times.</p>
      ) : (
        <>
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="radiogroup" aria-label="Day">
            {days.map(([d]) => {
              const p = dayParts(d);
              const on = d === day;
              return (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => {
                    setDay(d);
                    setTime("");
                  }}
                  className={cn(
                    "flex w-16 shrink-0 flex-col items-center rounded-xl border py-2 transition cursor-pointer",
                    on ? "border-primary ring-2 ring-primary/30" : "border-muted/30 hover:border-foreground/40",
                  )}
                >
                  <span className="text-small font-semibold text-muted">{p.wd}</span>
                  <span className="text-body font-bold leading-tight">{p.d}</span>
                  <span className="text-small text-muted">{p.mo}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Time">
            {dayTimes.map((t) => {
              const on = t.time === time;
              const c = clock(t.time);
              return (
                <button
                  key={t.time}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setTime(t.time)}
                  className={cn(
                    "rounded-xl border px-3 py-2 text-left transition cursor-pointer",
                    on ? "border-primary ring-2 ring-primary/30" : "border-muted/30 hover:border-foreground/40",
                  )}
                >
                  <span className="block font-bold">
                    {c.text} {c.ampm}
                  </span>
                  <span className="block text-small text-muted">Arrives {arrival(t.time)}</span>
                </button>
              );
            })}
          </div>

          {time && (
            <div className="space-y-3">
              <label className="relative block">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-primary" />
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  autoComplete="street-address"
                  placeholder="Street address, city"
                  className="w-full h-12 rounded-xl border border-muted/30 bg-background pl-10 pr-4 outline-none focus:border-primary"
                />
              </label>
              <button
                type="button"
                disabled={sending || address.trim().length < 8}
                onClick={book}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-body font-semibold text-white transition hover:bg-primary/90 active:scale-[0.98] disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              >
                {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Check className="h-5 w-5" />}
                {sending ? "Booking..." : `Book ${longDay(day)}, ${clock(time).text} ${clock(time).ampm}`}
              </button>
              <p className="text-center text-small text-muted">Pay after the job.</p>
            </div>
          )}
        </>
      )}

      {error && <p className="text-small font-semibold text-red-600">{error}</p>}
    </div>
  );
}
