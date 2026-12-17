// Google review phrases for the new couch shampoo landing pages.
// Same look as the landing review block (components/lp/couch/Testimonials.tsx):
// a white card with the name, the stars and the text. The reviews are passed in,
// word for word from Google, so this block has no avatars from the old list.
import { GoogleStars } from "@/components/oldComponents/GoogleStars";

export type Review = { name: string; text: string };

export function Reviews({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: Review[];
}) {
  return (
    <div className="mx-auto max-w-6xl px-4">
      <h2 className="heading-h2">{title}</h2>
      <h3 className="heading-h3 mt-2 mb-8 md:mb-12">{subtitle}</h3>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map(({ name, text }) => (
          <div key={name} className="rounded-2xl bg-background p-5 shadow-md">
            <div className="mb-4 inline-flex items-center gap-4">
              <span
                aria-hidden
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lead font-bold text-white"
              >
                {name.charAt(0)}
              </span>
              <div className="text-lead font-semibold">{name}</div>
            </div>
            <GoogleStars starsCount={5} inline text="" rating="" />
            <div className="mt-4 leading-6">{text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
