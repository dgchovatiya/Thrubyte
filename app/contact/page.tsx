import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";
import { Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Thrubyte. We respond within one business day."
};

export default function ContactPage() {
  return (
    <section className="relative pt-32 pb-24">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Contact</span>
          <h1 className="section-title mt-5">
            Tell us what you&apos;re <span className="text-gradient">building.</span>
          </h1>
          <p className="mt-5 text-lg text-slate-300">
            One business day. Honest scoping. No pitch decks.
          </p>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <aside className="md:col-span-4">
            <div className="flex flex-col gap-4">
              <InfoTile
                icon={<Mail className="h-5 w-5 text-brand-300" />}
                label="Email"
                value={site.email}
                href={`mailto:${site.email}`}
              />
              <InfoTile
                icon={<MapPin className="h-5 w-5 text-accent-400" />}
                label="Location"
                value={site.location}
              />
              <InfoTile
                icon={<Clock className="h-5 w-5 text-pink-300" />}
                label="Response time"
                value="< 24 business hours"
              />
            </div>
          </aside>

          <div className="md:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoTile({
  icon,
  label,
  value,
  href
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-900/40 p-5 transition hover:border-white/20 hover:bg-ink-900/70">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
        {icon}
      </div>
      <div>
        <div className="text-xs uppercase tracking-widest text-slate-500">{label}</div>
        <div className="mt-0.5 text-sm text-white">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}
