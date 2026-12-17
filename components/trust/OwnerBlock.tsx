import Image from "next/image";
import { Check } from "lucide-react";
import VladPhoto from "@/public/images/vlad-owner.webp";
import { PROMISE_PAY_AFTER, PROMISE_RECLEAN } from "@/data/brand";

// Owner block: Vlad's photo and a few plain lines in his voice.
// Same layout as the "Hi, I'm Vlad" block on /lp/carpet-cleaning-los-angeles (approved by Vlad),
// plain background, no waves (Vlad, Dec 16, 2026).
const LINES = [
  "I'm a dad of five, so I know what kids and pets do to a couch.",
  "Every job is done by our own trained technicians.",
  `${PROMISE_PAY_AFTER} ${PROMISE_RECLEAN}`,
];

export const OwnerBlock = ({ className = "" }: { className?: string }) => (
  <section className={`mx-auto max-w-6xl px-4 py-12 md:py-20 ${className}`}>
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      <div className="relative mx-auto md:mx-0 aspect-4/5 w-full max-w-sm overflow-hidden rounded-3xl shadow-xl">
        <Image
          src={VladPhoto}
          alt="Vlad, the owner of Angara Steamers, cleaning a gray couch"
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover"
        />
        <div className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-small font-semibold text-white">
          Vlad, owner
        </div>
      </div>
      <div>
        <h2 className="heading-h2 text-center md:text-left">Hi, I&apos;m Vlad. I own Angara Steamers.</h2>
        <ul className="mt-6 space-y-4">
          {LINES.map((line) => (
            <li key={line} className="flex gap-3 text-body">
              <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <span className="text-foreground">{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
