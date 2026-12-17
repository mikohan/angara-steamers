"use client";

// Price calculator (Vlad, Dec 16, 2026). Style = the site's current price cards and cart.
// Rules: page background only (no colored panels), lucide icons in button blue, plain words.
// Prices come from lib/quote.ts (data/prices.ts + data/addons.ts). The server prices it again.
// Finish: "Lock my price" (lead to GHL + Meta + email, photo optional) or "Pay online now" (Stripe).

import Image, { StaticImageData } from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeDollarSign,
  Camera,
  Check,
  CreditCard,
  HandCoins,
  Loader2,
  Lock,
  Minus,
  Plus,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { prices } from "@/data/prices";
import {
  CARPET_ROOM_PRICES,
  CATALOG,
  EMPTY_QUOTE,
  FAST_DRY_PRICE,
  PET_HAIR_PRICE,
  PILL_PRICE,
  PROTECTION_RATE,
  QuoteGroup,
  QuoteInput,
  BUNDLE_MIN_ROOMS,
  computeQuote,
  itemId,
} from "@/lib/quote";
import { submitPriceQuote } from "@/app/api/quote/actions";
import { BookTime, Booker } from "@/components/quote/BookTime";
import { cn } from "@/lib/utils";
import { LeadExtras, TextConsent } from "@/components/common/LeadExtras";

// ---------- state (kept in the browser, so a refresh keeps the choices) ----------

interface QuoteState extends QuoteInput {
  setCount: (id: string, n: number) => void;
  set: (patch: Partial<QuoteInput>) => void;
  reset: () => void;
}

const useQuote = create<QuoteState>()(
  persist(
    (set) => ({
      ...EMPTY_QUOTE,
      setCount: (id, n) =>
        set((s) => {
          const items = { ...s.items };
          if (n <= 0) delete items[id];
          else items[id] = Math.min(20, n);
          return { items };
        }),
      set: (patch) => set(patch),
      reset: () => set({ ...EMPTY_QUOTE }),
    }),
    { name: "price-calculator" },
  ),
);

const IMG: Record<string, StaticImageData> = Object.fromEntries(
  prices.map((p) => [itemId(p.item), p.img]),
);

const TABS: { group: QuoteGroup; label: string }[] = [
  { group: "couch", label: "Couches" },
  { group: "chair", label: "Chairs" },
  { group: "bed", label: "Mattress & bed" },
  { group: "rug", label: "Rugs" },
];

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

// ---------- main ----------

export function PriceCalculator({ className }: { className?: string }) {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const state = useQuote();
  const input: QuoteInput = hydrated ? state : EMPTY_QUOTE;
  const quote = useMemo(() => computeQuote(input), [input]);
  const [tab, setTab] = useState<QuoteGroup>("couch");
  const summaryRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [summaryInView, setSummaryInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        // globals.css hides the scroll-to-top button on phones while this is set
        if (e.isIntersecting) document.documentElement.setAttribute("data-calc-open", "");
        else document.documentElement.removeAttribute("data-calc-open");
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    const sum = summaryRef.current;
    const io2 = new IntersectionObserver(([e]) => setSummaryInView(e.isIntersecting), { threshold: 0.2 });
    if (sum) io2.observe(sum);
    return () => {
      document.documentElement.removeAttribute("data-calc-open");
      io.disconnect();
      io2.disconnect();
    };
  }, []);

  const biggestCouch = CATALOG.filter((c) => c.group === "couch" && input.items[c.id]).sort(
    (a, b) => b.price - a.price,
  )[0];

  return (
    <section
      id="price-calculator"
      ref={sectionRef}
      className={cn("mx-auto max-w-6xl px-4 scroll-mt-24", className)}
    >
      <div className="text-center md:text-left mb-8 md:mb-10">
        <h2 className="heading-h2">Your exact price in 30 seconds</h2>
        <p className="heading-sub mt-3">
          Pick what you want cleaned. The price you see is the price you pay.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
        <div className="space-y-10">
          {/* Step 1: furniture */}
          <div>
            <StepTitle n={1} title="What do you want cleaned?" />
            <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1" role="tablist">
              {TABS.map((t) => {
                const count = CATALOG.filter((c) => c.group === t.group).reduce(
                  (s, c) => s + (input.items[c.id] ?? 0),
                  0,
                );
                return (
                  <button
                    key={t.group}
                    role="tab"
                    aria-selected={tab === t.group}
                    onClick={() => setTab(t.group)}
                    className={cn(
                      "shrink-0 h-10 px-4 rounded-full border text-small font-semibold transition-colors cursor-pointer",
                      tab === t.group
                        ? "bg-foreground text-background border-foreground"
                        : "bg-background border-muted/30 text-foreground hover:border-foreground/40",
                    )}
                  >
                    {t.label}
                    {count > 0 && (
                      <span
                        className={cn(
                          "ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-small tabular-nums",
                          tab === t.group ? "bg-background text-foreground" : "bg-primary text-white",
                        )}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {CATALOG.filter((c) => c.group === tab).map((c) => (
                <ItemTile
                  key={c.id}
                  name={c.name}
                  size={c.size}
                  price={c.price}
                  img={IMG[c.id]}
                  count={input.items[c.id] ?? 0}
                  onChange={(n) => state.setCount(c.id, n)}
                />
              ))}
            </div>
          </div>

          {/* Step 2: carpet */}
          <div>
            <StepTitle n={2} title="Carpet too?" />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[0, ...CARPET_ROOM_PRICES.map((_, i) => i + 1)].map((rooms) => (
                <button
                  key={rooms}
                  onClick={() => state.set({ carpetRooms: rooms })}
                  aria-pressed={input.carpetRooms === rooms}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-colors cursor-pointer",
                    input.carpetRooms === rooms
                      ? "border-primary ring-2 ring-primary/30 bg-background"
                      : "border-muted/30 bg-background hover:border-foreground/40",
                  )}
                >
                  <div className="font-semibold text-small">
                    {rooms === 0 ? "No carpet" : `${rooms} ${rooms === 1 ? "room" : "rooms"}`}
                  </div>
                  <div className="text-small text-muted tabular-nums">
                    {rooms === 0 ? " " : money(CARPET_ROOM_PRICES[rooms - 1])}
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-2 text-small text-muted">
              More than {CARPET_ROOM_PRICES.length} rooms? Pick {CARPET_ROOM_PRICES.length} and tell us in the
              notes. We price the rest from your photo.
            </p>

            <AnimatePresence>
              {quote.bundleOffer > 0 && biggestCouch && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-primary/40 bg-background p-4"
                >
                  <Sparkles className="h-6 w-6 shrink-0 text-primary" />
                  <p className="flex-1 text-small">
                    <span className="font-semibold">
                      Add {BUNDLE_MIN_ROOMS} carpet rooms and your {biggestCouch.name.toLowerCase()} is half
                      price.
                    </span>{" "}
                    You save {money(quote.bundleOffer)}.
                  </p>
                  <button
                    onClick={() => state.set({ carpetRooms: BUNDLE_MIN_ROOMS })}
                    className="h-10 px-4 rounded-lg bg-primary text-white text-small font-semibold hover:bg-primary/90 cursor-pointer"
                  >
                    Add {BUNDLE_MIN_ROOMS} rooms
                  </button>
                </motion.div>
              )}
              {quote.bundleSaving > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-3 rounded-2xl border border-price-green/40 bg-background p-4"
                >
                  <Check className="h-6 w-6 shrink-0 text-price-green" />
                  <p className="text-small font-semibold">
                    Bundle on: your {biggestCouch?.name.toLowerCase()} is half price. You save{" "}
                    {money(quote.bundleSaving)}.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Step 3: extras, once there is furniture */}
          {quote.pieces > 0 && (
            <div>
              <StepTitle n={3} title="Extras (only if you need them)" />
              <div className="grid sm:grid-cols-2 gap-3">
                <ExtraCount
                  title="Pet hair removal"
                  text="We pull the fur out of the fabric first."
                  price={`${money(PET_HAIR_PRICE)} a piece`}
                  value={input.petHair}
                  max={quote.pieces}
                  onChange={(n) => state.set({ petHair: n })}
                />
                <ExtraCount
                  title="Pill removal"
                  text="We shave off the fuzz balls so the fabric looks smooth."
                  price={`${money(PILL_PRICE)} a piece`}
                  value={input.pills}
                  max={quote.pieces}
                  onChange={(n) => state.set({ pills: n })}
                />
                <ExtraToggle
                  title="Fast Dry"
                  text="We leave fans. Dry in 1 to 3 hours instead of 5 to 10."
                  price={money(FAST_DRY_PRICE)}
                  on={input.fastDry}
                  onChange={(on) => state.set({ fastDry: on })}
                />
                <ExtraToggle
                  title="Fabric protection (Scotchgard)"
                  text="Spills bead up so you can wipe them off. We come back the next day, when the fabric is dry."
                  price={`${Math.round(PROTECTION_RATE * 100)}% of the cleaning`}
                  on={input.protection}
                  onChange={(on) => state.set({ protection: on })}
                />
              </div>
            </div>
          )}
        </div>

        {/* Summary */}
        <div ref={summaryRef} className="lg:sticky lg:top-28 scroll-mt-24">
          <Summary quote={quote} input={input} onReset={state.reset} />
        </div>
      </div>

      {/* Phone: total bar while the calculator is on screen and the summary is not.
          Rendered into <body>: a transformed page wrapper would break position: fixed. */}
      {hydrated &&
        createPortal(
      <AnimatePresence>
        {inView && !summaryInView && quote.total > 0 && (
          <motion.div
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            exit={{ y: 80 }}
            className="lg:hidden fixed bottom-0 inset-x-0 z-40 border-t border-muted/20 bg-background/95 backdrop-blur px-4 py-3 flex items-center justify-between gap-4"
          >
            <div>
              <div className="text-small text-muted font-semibold">Your price</div>
              <div className="text-title font-bold tabular-nums">{money(quote.total)}</div>
            </div>
            <button
              onClick={() => summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="h-12 px-6 rounded-xl bg-primary text-white font-semibold cursor-pointer"
            >
              Lock my price
            </button>
          </motion.div>
        )}
      </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}

// ---------- pieces ----------

function StepTitle({ n, title }: { n: number; title: string }) {
  return (
    <h3 className="flex items-center gap-3 text-body md:text-lead font-bold mb-4">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary text-primary text-small font-bold">
        {n}
      </span>
      {title}
    </h3>
  );
}

function Stepper({
  value,
  onChange,
  max = 20,
  label,
}: {
  value: number;
  onChange: (n: number) => void;
  max?: number;
  label: string;
}) {
  return (
    <div className="flex items-center gap-1 rounded-lg border border-muted/30 bg-background p-0.5">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onChange(Math.max(0, value - 1));
        }}
        aria-label={`Fewer: ${label}`}
        className="h-9 w-9 flex items-center justify-center rounded-md hover:bg-muted/10 cursor-pointer"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-6 text-center font-semibold text-small tabular-nums">{value}</span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onChange(Math.min(max, value + 1));
        }}
        disabled={value >= max}
        aria-label={`More: ${label}`}
        className="h-9 w-9 flex items-center justify-center rounded-md hover:bg-muted/10 disabled:opacity-30 cursor-pointer"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

function ItemTile({
  name,
  size,
  price,
  img,
  count,
  onChange,
}: {
  name: string;
  size?: string;
  price: number;
  img?: StaticImageData;
  count: number;
  onChange: (n: number) => void;
}) {
  const on = count > 0;
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => !on && onChange(1)}
      onKeyDown={(e) => {
        if (!on && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onChange(1);
        }
      }}
      aria-pressed={on}
      className={cn(
        "relative flex flex-col rounded-2xl border bg-background p-3 text-left transition-all",
        on
          ? "border-primary ring-2 ring-primary/30"
          : "border-muted/30 hover:border-foreground/40 hover:shadow-sm cursor-pointer",
      )}
    >
      {on && (
        <span className="absolute top-2 right-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white">
          <Check className="h-4 w-4" />
        </span>
      )}
      <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-muted/10">
        {img && <Image src={img} alt={name} fill sizes="(max-width: 768px) 45vw, 220px" className="object-cover" />}
      </div>
      <div className="mt-3 font-semibold leading-tight">{name}</div>
      <div className="text-small text-muted">{size ?? " "}</div>
      <div className="mt-2 flex items-center justify-between gap-2 min-h-10">
        <span className="text-body font-bold text-primary tabular-nums">{money(price)}</span>
        {on ? (
          <Stepper value={count} onChange={onChange} label={name} />
        ) : (
          <span className="inline-flex h-9 items-center gap-1 rounded-lg bg-foreground px-3 text-small font-semibold text-background">
            <Plus className="h-4 w-4" /> Add
          </span>
        )}
      </div>
    </div>
  );
}

function ExtraCount({
  title,
  text,
  price,
  value,
  max,
  onChange,
}: {
  title: string;
  text: string;
  price: string;
  value: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border bg-background p-4 flex flex-col",
        value > 0 ? "border-primary ring-2 ring-primary/30" : "border-muted/30",
      )}
    >
      <div className="font-semibold">{title}</div>
      <p className="text-small text-muted mt-1 flex-1">{text}</p>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-small font-semibold tabular-nums">{price}</span>
        <Stepper value={value} onChange={onChange} max={max} label={title} />
      </div>
    </div>
  );
}

function ExtraToggle({
  title,
  text,
  price,
  on,
  onChange,
}: {
  title: string;
  text: string;
  price: string;
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!on)}
      aria-pressed={on}
      className={cn(
        "rounded-2xl border bg-background p-4 flex flex-col text-left cursor-pointer",
        on ? "border-primary ring-2 ring-primary/30" : "border-muted/30 hover:border-foreground/40",
      )}
    >
      <div className="font-semibold">{title}</div>
      <p className="text-small text-muted mt-1 flex-1">{text}</p>
      <div className="mt-3 flex items-center justify-between w-full">
        <span className="text-small font-semibold">{price}</span>
        <span
          className={cn(
            "inline-flex h-9 items-center gap-1 rounded-lg px-3 text-small font-semibold",
            on ? "bg-primary text-white" : "bg-foreground text-background",
          )}
        >
          {on ? (
            <>
              <Check className="h-4 w-4" /> Added
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" /> Add
            </>
          )}
        </span>
      </div>
    </button>
  );
}

// ---------- summary + finish ----------

const PROMISES = [
  { icon: BadgeDollarSign, text: "Fixed price" },
  { icon: HandCoins, text: "Pay after" },
  { icon: RotateCcw, text: "Free re-clean if you're not happy" },
];

type Stage = "summary" | "form" | "sending" | "done";

function Summary({
  quote,
  input,
  onReset,
}: {
  quote: ReturnType<typeof computeQuote>;
  input: QuoteInput;
  onReset: () => void;
}) {
  const [stage, setStage] = useState<Stage>("summary");
  const [paying, setPaying] = useState(false);
  const [sentTotal, setSentTotal] = useState(0);
  const [sent, setSent] = useState<{ input: QuoteInput; who: Booker } | null>(null);
  const empty = quote.total === 0;

  const pay = async () => {
    setPaying(true);
    push({ event: "begin_checkout", value: quote.total, currency: "USD", source: "price calculator" });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quote: input }),
      });
      const { url } = await res.json();
      if (url) {
        window.location.href = url;
        return;
      }
    } catch {}
    setPaying(false);
    alert("Payment page did not open. Please try again or text us.");
  };

  if (stage === "done") {
    return (
      <div className="rounded-3xl border border-muted/20 bg-background p-6 shadow-sm text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-price-green">
          <Check className="h-7 w-7 text-price-green" />
        </div>
        <h3 className="text-title font-bold">Your price is locked</h3>
        <p className="text-muted">
          Your price: <span className="font-bold text-foreground">{money(sentTotal)}</span>.
        </p>
        {sent && (
          <div className="border-t border-muted/20 pt-4">
            <BookTime input={sent.input} total={sentTotal} who={sent.who} />
          </div>
        )}
        <button
          onClick={() => {
            onReset();
            setStage("summary");
          }}
          className="text-small text-muted underline cursor-pointer"
        >
          Start a new price
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-muted/20 bg-background p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lead font-bold">Your price</h3>
        {!empty && (
          <button onClick={onReset} className="text-small text-muted underline cursor-pointer">
            Clear
          </button>
        )}
      </div>

      {empty ? (
        <p className="text-small text-muted">Tap what you want cleaned. Your price shows up here.</p>
      ) : (
        <ul className="space-y-2 text-small">
          {quote.lines.map((l, i) => (
            <li key={`${l.name}-${i}`} className="flex justify-between gap-3">
              <span>
                {l.name}
                {l.quantity > 1 && <span className="text-muted"> x{l.quantity}</span>}
                {l.note && <span className="block text-small font-semibold text-price-green">{l.note}</span>}
              </span>
              <span className="font-semibold tabular-nums">{money(l.unitPrice * l.quantity)}</span>
            </li>
          ))}
        </ul>
      )}

      {quote.bundleSaving > 0 && (
        <div className="flex justify-between text-small font-semibold text-price-green">
          <span>You save</span>
          <span className="tabular-nums">{money(quote.bundleSaving)}</span>
        </div>
      )}

      <div className="flex items-baseline justify-between border-t border-muted/20 pt-4">
        <span className="font-semibold">Total</span>
        <motion.span
          key={quote.total}
          initial={{ scale: 0.9, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-title font-bold tabular-nums"
        >
          {money(quote.total)}
        </motion.span>
      </div>

      <ul className="grid gap-2">
        {PROMISES.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-2 text-small font-semibold">
            <Icon className="h-5 w-5 text-primary shrink-0" />
            {text}
          </li>
        ))}
      </ul>

      {stage === "summary" ? (
        <div className="space-y-3">
          <button
            disabled={empty}
            onClick={() => setStage("form")}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-body font-semibold text-white transition hover:bg-primary/90 active:scale-[0.98] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <Lock className="h-5 w-5" /> Lock my price
          </button>
          <button
            disabled={empty || paying}
            onClick={pay}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-muted/30 py-3 font-semibold transition hover:border-foreground/40 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            {paying ? <Loader2 className="h-5 w-5 animate-spin" /> : <CreditCard className="h-5 w-5 text-primary" />}
            Pay online now
          </button>
          <p className="text-center text-small text-muted">No card needed to lock your price. Most people pay after.</p>
        </div>
      ) : (
        <LockForm
          input={input}
          total={quote.total}
          sending={stage === "sending"}
          onCancel={() => setStage("summary")}
          onSending={() => setStage("sending")}
          onDone={(t, who) => {
            setSentTotal(t);
            setSent({ input, who });
            setStage("done");
          }}
          onFail={() => setStage("form")}
        />
      )}
    </div>
  );
}

function push(data: Record<string, unknown>) {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(data);
}

// Shrink a phone photo before upload (max 1600 px, JPEG), so it sends fast on mobile data.
async function shrink(file: File): Promise<File> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

function LockForm({
  input,
  total,
  sending,
  onCancel,
  onSending,
  onDone,
  onFail,
}: {
  input: QuoteInput;
  total: number;
  sending: boolean;
  onCancel: () => void;
  onSending: () => void;
  onDone: (total: number, who: Booker) => void;
  onFail: () => void;
}) {
  const [phone, setPhone] = useState("");
  const [photos, setPhotos] = useState<{ file: File; url: string }[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const onPhone = (v: string) => {
    let d = v.replace(/\D/g, "");
    if (d.length === 11 && d.startsWith("1")) d = d.slice(1);
    d = d.slice(0, 10);
    setPhone(
      d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d ? `(${d}` : "",
    );
  };

  const addPhotos = async (files: FileList | null) => {
    if (!files) return;
    const list = await Promise.all(Array.from(files).slice(0, 4 - photos.length).map(shrink));
    setPhotos((p) => [...p, ...list.map((file) => ({ file, url: URL.createObjectURL(file) }))].slice(0, 4));
  };

  const submit = async (fd: FormData) => {
    onSending();
    const eventId = `lead_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const qs = new URLSearchParams(window.location.search);
    fd.set("phone", phone);
    fd.set("eventId", eventId);
    fd.set("quote", JSON.stringify(input));
    fd.set("utmSource", qs.get("utm_source") || "direct");
    fd.set("utmMedium", qs.get("utm_medium") || "none");
    fd.set("utmCampaign", qs.get("utm_campaign") || "none");
    fd.set("utmContent", qs.get("utm_content") || "none");
    fd.set("utmTerm", qs.get("utm_term") || "none");
    fd.delete("photos");
    photos.forEach((p) => fd.append("photos", p.file));

    const name = ((fd.get("name") as string) || "").trim().split(/\s+/);
    push({
      event: "form_submitted",
      event_id: eventId,
      estimated_value: total,
      first_name: name[0] || "",
      ...(name.length > 1 ? { last_name: name.slice(1).join(" ") } : {}),
      utm_source: qs.get("utm_source") || "direct",
      utm_medium: qs.get("utm_medium") || "none",
      utm_campaign: qs.get("utm_campaign") || "none",
      form: "price calculator",
    });

    try {
      const res = await submitPriceQuote(fd);
      if (res.success) {
        onDone(res.total ?? total, {
          name: ((fd.get("name") as string) || "").trim(),
          phone,
          photos: photos.length,
          notes: ((fd.get("notes") as string) || "").trim(),
        });
        return;
      }
    } catch {}
    onFail();
    alert("It did not send. Please check your name and phone and try again.");
  };

  const phoneOk = phone.replace(/\D/g, "").length === 10;

  return (
    <form action={submit} className="space-y-3">
      <input
        name="name"
        required
        autoComplete="name"
        placeholder="Your name"
        className="w-full h-12 rounded-xl border border-muted/30 bg-background px-4 outline-none focus:border-primary"
      />
      <input
        name="phone-display"
        required
        inputMode="tel"
        autoComplete="tel"
        placeholder="Phone (we text you)"
        value={phone}
        onChange={(e) => onPhone(e.target.value)}
        className="w-full h-12 rounded-xl border border-muted/30 bg-background px-4 outline-none focus:border-primary"
      />

      <div>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            addPhotos(e.target.files);
            e.target.value = "";
          }}
        />
        {photos.length < 4 && (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex w-full items-center gap-3 rounded-xl border border-dashed border-muted/40 p-3 text-left hover:border-primary cursor-pointer"
          >
            <Camera className="h-6 w-6 shrink-0 text-primary" />
            <span className="text-small">
              <span className="font-semibold">Add a photo of your couch</span>
              <span className="block text-small text-muted">
                Once we see it matches, this price is final. No surprises at your door.
              </span>
            </span>
          </button>
        )}
        {photos.length > 0 && (
          <div className="mt-2 flex gap-2">
            {photos.map((p, i) => (
              <div key={p.url} className="relative h-16 w-16 overflow-hidden rounded-lg border border-muted/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  aria-label="Remove photo"
                  onClick={() => setPhotos((l) => l.filter((_, j) => j !== i))}
                  className="absolute top-0.5 right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-foreground/80 text-background cursor-pointer"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <LeadExtras />

      <textarea
        name="notes"
        rows={2}
        placeholder="Anything else? (optional)"
        className="w-full rounded-xl border border-muted/30 bg-background px-4 py-3 text-small outline-none focus:border-primary"
      />

      <button
        type="submit"
        disabled={sending || !phoneOk}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-body font-semibold text-white transition hover:bg-primary/90 disabled:opacity-50 cursor-pointer"
      >
        {sending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Lock className="h-5 w-5" />}
        {sending ? "Sending..." : `Lock my price: ${money(total)}`}
      </button>
      <TextConsent />
      <button type="button" onClick={onCancel} className="w-full text-small text-muted underline cursor-pointer">
        Back
      </button>
    </form>
  );
}
