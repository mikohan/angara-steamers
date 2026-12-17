import Image from "next/image";
import MainImage from "@/public/vasya_rug.webp";
import {
  Phone,
  Mail,
  ShieldCheck,
  Lock,
  FileText,
  UserCircle,
} from "lucide-react";
import { Breadcrumbs } from "@/components/common/BreadCrumbs";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy & Terms | Angara Steamers",
  description:
    "Read the privacy policy, service terms, and conditions for Angara Steamers upholstery and carpet cleaning services in Los Angeles.",
  alternates: {
    canonical: "https://angarasteamers.com/policy",
  },
  openGraph: {
    title: "Privacy Policy & Terms | Angara Steamers",
    description: "Privacy policy and terms of service for Angara Steamers.",
    url: "https://angarasteamers.com/policy",
    siteName: "Angara Steamers",
    type: "website",
    images: [
      {
        url: "/images/og_image.webp",
        width: 1200,
        height: 630,
        alt: "Angara Steamers Professional Upholstery Cleaning",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicy() {
  const phone = process.env.NEXT_PUBLIC_COMPANY_PHONE;
  const email = process.env.NEXT_PUBLIC_COMPANY_EMAIL;

  const highlights = [
    { label: "Your Data Is Never Sold", icon: <ShieldCheck className="size-5" /> },
    { label: "Clear Cookie Choices", icon: <Lock className="size-5" /> },
    { label: "CCPA/CPRA Compliant", icon: <FileText className="size-5" /> },
    { label: "Secure Storage", icon: <Lock className="size-5" /> },
  ];
  const breadcrumbSegments = [
    { label: "Home", path: "/" },
    { label: "Policy", path: "/policy" },
  ];
  return (
    <main className="min-h-screen bg-background py-16 px-6 lg:py-24 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <Breadcrumbs className="mb-8" segments={breadcrumbSegments} />
      </div>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        {/* Left Column: Personal Touch */}
        <aside className="space-y-8">
          <div className="relative aspect-4/5 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-primary/20">
            <Image
              src={MainImage}
              alt="Owner of Angara Steamers"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-x-0 bottom-0 p-8 bg-linear-to-t from-primary-800/80 to-transparent">
              <p className="text-lead font-bold text-white leading-tight">
                Dedicated to Your Trust
              </p>
              <p className="text-white/90 mt-2 font-normal">
                Angara Steamers Upholstery Cleaning
              </p>
            </div>
          </div>

          <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10">
            <h3 className="text-lead font-bold text-foreground mb-6 flex items-center gap-2">
              <UserCircle className="text-primary" /> Our Commitment
            </h3>
            <div className="flex flex-col gap-3">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 text-muted bg-background/50 px-4 py-3 rounded-xl border border-primary/5"
                >
                  <span className="text-primary">{item.icon}</span>
                  <span className="font-normal text-small">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Column: Editorial Content */}
        <article className="bg-background border border-primary/10 p-8 md:p-12 rounded-[2.5rem] shadow-sm">
          <header className="mb-12">
            <h1 className="text-display md:text-display-lg font-bold text-foreground tracking-tight mb-4">
              Your Privacy Matters.
            </h1>
            <p className="text-lead text-muted">
              How we handle your data with respect and transparency.
            </p>
          </header>

          <div className="text-foreground space-y-10 leading-relaxed">
            <section>
              <h2 className="text-lead font-bold mb-3 text-primary">
                What We Collect
              </h2>
              <p>
                As a specialized upholstery cleaning service in Los Angeles, we
                keep data collection minimal. We only request your{" "}
                <strong>Name</strong>, <strong>Email Address</strong>, and{" "}
                <strong>Phone Number</strong> to coordinate your cleaning
                sessions.
              </p>
            </section>

            <section>
              <h2 className="text-lead font-bold mb-3 text-primary">
                How Your Data is Used
              </h2>
              <p>
                Your information is used strictly for communication and
                scheduling. We use it to send you booking confirmations and
                necessary service updates via email or text. Your data is kept
                in our secure, private database.
              </p>
            </section>

            <section className="bg-primary text-white p-8 rounded-2xl shadow-lg">
              <h2 className="text-lead font-bold mb-3">Strict Privacy Policy</h2>
              <p className="text-white/90">
                <strong>
                  We never sell or rent your personal information.
                </strong>{" "}
                We share it only with the service providers that help us run
                the business: payment processing, email delivery, and the
                analytics and advertising tools described below. We believe your
                trust is the most important part of our service.
              </p>
            </section>

            <section>
              <h2 className="text-lead font-bold mb-3 text-primary">
                Cookies & Tracking
              </h2>
              <div className="space-y-4">
                <p>
                  Our website uses cookies and similar tools from Google
                  Analytics, Google Tag Manager, Meta Pixel and Yandex Metrica.
                  They count visits, show us which pages help visitors, and
                  measure how well our ads work.
                </p>
                <p>
                  When you send a quote request or booking, we also tell Meta
                  that a request happened, together with your contact details
                  in hashed (scrambled) form, so Meta can match it to our ads.
                  These providers handle this data under their own policies:{" "}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline">Google</a>,{" "}
                  <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer" className="text-primary underline">Meta</a>{" "}
                  and{" "}
                  <a href="https://yandex.com/legal/confidential/" target="_blank" rel="noopener noreferrer" className="text-primary underline">Yandex</a>.
                </p>
                <p>
                  You can block or delete cookies in your browser settings, opt
                  out of Google Analytics with the{" "}
                  <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary underline">Google Analytics opt-out add-on</a>,
                  and manage ad preferences in your Facebook or Instagram
                  settings.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-lead font-bold mb-3 text-primary">
                YouTube API Services
              </h2>
              <div className="space-y-4">
                <p>
                  We use YouTube API Services to upload videos of our own
                  cleaning work to our own YouTube channels. Watching our videos
                  on YouTube is covered by the{" "}
                  <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer" className="text-primary underline">
                    YouTube Terms of Service
                  </a>{" "}
                  and the{" "}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary underline">
                    Google Privacy Policy
                  </a>
                  .
                </p>
                <p>
                  Our upload tool connects only to YouTube channels owned by our
                  company. It stores only what it needs to publish: an access
                  token for our own channel, kept on our private server, and the
                  IDs and titles of the videos we upload. It collects no
                  information about website visitors or other YouTube users.
                </p>
                <p>
                  The channel owner can revoke this access at any time in{" "}
                  <a href="https://security.google.com/settings/security/permissions" target="_blank" rel="noopener noreferrer" className="text-primary underline">
                    Google security settings
                  </a>
                  . We delete stored tokens within 7 days after access is
                  revoked, or sooner on request to {email || "our email"}.
                </p>
              </div>
            </section>

            <section id="sms">
              <h2 className="text-lead font-bold mb-3 text-primary">
                Text Messages (SMS)
              </h2>
              <div className="space-y-4">
                <p>
                  When you give us your phone number and agree to receive
                  texts, Angara Lab LLC (Angara Steamers) may text you about
                  your quote, your booking, your cleaning, and occasional
                  offers. Message frequency varies. Message and data rates may
                  apply.
                </p>
                <p>
                  Reply STOP at any time to stop receiving texts, or HELP for
                  help. You can also reach us at {email || "our email"}
                  {phone ? ` or ${phone}` : ""}. Agreeing to texts is not a
                  condition of any purchase.
                </p>
                <p>
                  <strong>
                    We do not share or sell your mobile phone number or your
                    text message opt-in consent with any third parties or
                    affiliates for their marketing or promotional purposes.
                  </strong>{" "}
                  The only parties that handle your number are the providers
                  that deliver our messages.
                </p>
              </div>
            </section>

            <section id="terms">
              <h2 className="text-lead font-bold mb-3 text-primary">
                Terms of Service
              </h2>
              <div className="space-y-4">
                <p>
                  Angara Steamers provides upholstery, carpet and rug cleaning
                  in the Los Angeles area. Prices and the scope of each job are
                  confirmed with you before the cleaning starts.
                </p>
                <p>
                  Photos and videos on this website and on our social media
                  channels show our own work and belong to Angara Lab LLC. You
                  may share links to them; please ask us before reusing the
                  files themselves.
                </p>
                <p>
                  Questions about these terms: {email || "contact us by email"}
                  {phone ? ` or ${phone}` : ""}.
                </p>
              </div>
            </section>
          </div>

          <footer className="mt-16 pt-10 border-t border-primary/10 grid md:grid-cols-2 gap-6">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-primary/5 transition-colors text-foreground"
            >
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <Mail className="size-6" />
              </div>
              <span className="font-semibold">{email || "Email Pending"}</span>
            </a>
            <a
              href={`tel:${phone}`}
              className="flex items-center gap-4 p-4 rounded-xl hover:bg-primary/5 transition-colors text-foreground"
            >
              <div className="bg-primary/10 p-3 rounded-full text-primary">
                <Phone className="size-6" />
              </div>
              <span className="font-semibold">{phone || "Phone Pending"}</span>
            </a>
          </footer>
        </article>
      </div>
    </main>
  );
}
