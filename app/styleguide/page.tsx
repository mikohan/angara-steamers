// Design system preview. Not for customers: hidden from search and the sitemap.
// Rules live in Notion: "Design system: angarasteamers.com".
import { Metadata } from "next";
import {
  BeforeAfter,
  LeadFormFields,
  Photo,
  PriceList,
  Questions,
  ReviewCard,
  Stars,
  VideoPlaceholder,
} from "@/components/ds/parts";

export const metadata: Metadata = {
  title: "Design system | Angara Steamers",
  robots: { index: false, follow: false },
};

const colors = [
  { name: "Primary", value: "#3F91EE", cls: "bg-primary", use: "Buttons and the logo" },
  { name: "Primary 800", value: "#225187", cls: "bg-primary-800", use: "Small blue text and links" },
  { name: "Foreground", value: "#010611", cls: "bg-foreground", use: "Text and prices" },
  { name: "Muted", value: "#4E5660", cls: "bg-muted", use: "Secondary text" },
  { name: "Background", value: "#F4F9FF", cls: "bg-background", use: "Page" },
  { name: "Surface", value: "#FFFFFF", cls: "bg-surface", use: "Cards and fields" },
  { name: "Star", value: "#FEC901", cls: "bg-star", use: "Review stars only" },
  { name: "Danger", value: "red", cls: "bg-danger", use: "Form errors only" },
];

const spacing = [
  { px: 4, cls: "w-1" },
  { px: 8, cls: "w-2" },
  { px: 12, cls: "w-3" },
  { px: 16, cls: "w-4" },
  { px: 24, cls: "w-6" },
  { px: 32, cls: "w-8" },
  { px: 48, cls: "w-12" },
  { px: 64, cls: "w-16" },
  { px: 96, cls: "w-24" },
];

function Block({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="ds-group border-t border-line py-12">
      <div className="ds-stack">
        <h2 className="ds-title">{title}</h2>
        {note && <p className="ds-small max-w-2xl">{note}</p>}
      </div>
      {children}
    </section>
  );
}

export default function Styleguide() {
  return (
    <div className="light">
      <div className="ds-container pb-24 pt-28">
        <div className="ds-stack pb-12">
          <span className="ds-label">Design system</span>
          <h1 className="text-display md:text-display-lg ds-display">Angara Steamers website</h1>
          <p className="ds-lead max-w-2xl">
            One blue, one font, five text sizes, one spacing scale and three
            corner sizes. Every new page is built from the parts on this page.
          </p>
        </div>

        <Block title="Color" note="One brand blue. Everything else is dark, gray or white on the same hue. Yellow is for stars and red is for form errors.">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {colors.map((c) => (
              <div key={c.name} className="ds-card ds-stack p-3">
                <div className={`h-16 rounded-field border border-line ${c.cls}`} />
                <div>
                  <div className="ds-body font-semibold">{c.name}</div>
                  <div className="ds-small font-mono">{c.value}</div>
                  <div className="ds-small">{c.use}</div>
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block title="Type" note="Inter only. Body text is 16 px. Hierarchy comes from weight and the gray color.">
          <div className="ds-group">
            <div className="ds-stack">
              <span className="ds-small font-mono">ds-display · 36 px on phones, 48 px on desktop · extra bold</span>
              <p className="ds-display">Couch cleaning in Los Angeles</p>
            </div>
            <div className="ds-stack">
              <span className="ds-small font-mono">ds-title · 28 px · bold</span>
              <p className="ds-title">Tried it yourself?</p>
            </div>
            <div className="ds-stack">
              <span className="ds-small font-mono">ds-lead · 20 px · gray</span>
              <p className="ds-lead">Send a photo of your couch and get the exact price.</p>
            </div>
            <div className="ds-stack">
              <span className="ds-small font-mono">ds-body · 16 px</span>
              <p className="ds-body max-w-2xl">The couch dries in 5 to 10 hours. Fans cost $49 and bring it down to 1 to 3 hours.</p>
            </div>
            <div className="ds-stack">
              <span className="ds-small font-mono">ds-small · 14 px · gray</span>
              <p className="ds-small">Huntington Beach</p>
            </div>
            <div className="ds-stack">
              <span className="ds-small font-mono">ds-label · 14 px · semibold · dark blue</span>
              <p className="ds-label">Angara Steamers · Los Angeles</p>
            </div>
          </div>
        </Block>

        <Block title="Spacing" note="Only these steps. 8 to 12 inside a group, 24 to 32 between groups, 64 on phones and 96 on desktop between sections.">
          <div className="ds-stack">
            {spacing.map((s) => (
              <div key={s.px} className="flex items-center gap-4">
                <span className="ds-small w-12 font-mono">{s.px}</span>
                <span className={`h-4 rounded-sm bg-primary ${s.cls}`} />
              </div>
            ))}
          </div>
        </Block>

        <Block title="Corners" note="Three sizes: 12 px for fields and buttons, 24 px for cards and photos, a full pill for tags.">
          <div className="flex flex-wrap items-end gap-6">
            <div className="ds-stack items-center">
              <div className="h-20 w-32 rounded-field border-2 border-primary bg-surface" />
              <span className="ds-small font-mono">rounded-field · 12</span>
            </div>
            <div className="ds-stack items-center">
              <div className="h-20 w-32 rounded-card border-2 border-primary bg-surface" />
              <span className="ds-small font-mono">rounded-card · 24</span>
            </div>
            <div className="ds-stack items-center">
              <div className="h-10 w-32 rounded-full border-2 border-primary bg-surface" />
              <span className="ds-small font-mono">rounded-full</span>
            </div>
          </div>
        </Block>

        <Block title="Buttons and tags" note="One main button and one outline button. Both are 56 px tall with bold 18 px text.">
          <div className="flex flex-wrap items-center gap-4">
            <button className="btn-primary">Get my exact price</button>
            <button className="btn-outline">Call</button>
            <span className="ds-tag">3-seat sofa</span>
            <Stars />
          </div>
        </Block>

        <Block title="First screen" note="How the parts sit together on a phone: label, heading, lead line, stars, form, and the video slot.">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div className="ds-group">
              <div className="ds-stack">
                <span className="ds-label">Angara Steamers · Los Angeles</span>
                <h3 className="ds-display">Heading goes here</h3>
                <p className="ds-lead">The lead line goes here, in one or two sentences.</p>
                <Stars />
              </div>
              <LeadFormFields button="Button text" />
            </div>
            <VideoPlaceholder />
          </div>
        </Block>

        <Block title="Price list" note="Prices are dark and bold. They always come from angarasteamers.com/prices.">
          <div className="max-w-xl">
            <PriceList
              items={[
                { name: "Loveseat", price: 145 },
                { name: "3-seat sofa", price: 165 },
                { name: "Small L-shape", price: 195, note: "3 to 4 seats" },
                { name: "L-shape", price: 245, note: "5 to 6 seats" },
                { name: "Sectional", price: 295, note: "7 to 8 seats" },
              ]}
            />
          </div>
        </Block>

        <Block title="Before and after" note="Two photos side by side, then the couch type, the city and the website price.">
          <div className="grid gap-8 md:grid-cols-2">
            <BeforeAfter couch="3-seat sofa" city="Huntington Beach" price={165} />
            <BeforeAfter couch="L-shape, 5 to 6 seats" city="West Covina" price={245} />
          </div>
        </Block>

        <Block title="Photo" note="One corner size for every photo. Photos are 4:3, the hero video is 9:16.">
          <div className="max-w-md">
            <Photo label="Half cleaned" />
          </div>
        </Block>

        <Block title="Review" note="Real Google reviews only. Stars with no count.">
          <div className="grid gap-4 md:grid-cols-2">
            <ReviewCard name="Customer name" text="The text of a real Google review goes here." />
            <ReviewCard name="Customer name" text="The text of a real Google review goes here." />
          </div>
        </Block>

        <Block title="Questions">
          <div className="max-w-2xl">
            <Questions
              items={[
                { q: "How long does it take to dry?", a: "5 to 10 hours. Fans cost $49 and bring it down to 1 to 3 hours." },
                { q: "Do you clean my fabric?", a: "Yes, we clean any fabric." },
              ]}
            />
          </div>
        </Block>
      </div>
    </div>
  );
}
