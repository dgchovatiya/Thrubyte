"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

const budgets = ["< $10k", "$10k – $25k", "$25k – $75k", "$75k+", "Not sure yet"];
const interests = ["AI", "Web", "Product", "Maintain & Scale", "Cloud", "Design"];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [budget, setBudget] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);

  const toggleInterest = (i: string) =>
    setSelected((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative rounded-3xl border border-white/10 bg-ink-900/40 p-8 backdrop-blur-xl sm:p-10">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="thanks"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-8 text-center"
          >
            <CheckCircle2 className="h-12 w-12 text-brand-300" />
            <h3 className="mt-5 font-display text-2xl font-semibold text-white">
              Message received.
            </h3>
            <p className="mt-2 max-w-md text-slate-300">
              We&apos;ll be in touch within one business day. In the meantime, feel
              free to forward anything that gives us more context — repos, docs,
              decks, screenshots.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            className="space-y-6"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" name="name" required />
              <Field label="Work email" name="email" type="email" required />
            </div>
            <Field label="Company" name="company" required={false} />

            <div>
              <Label>What are you exploring?</Label>
              <div className="mt-3 flex flex-wrap gap-2">
                {interests.map((i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => toggleInterest(i)}
                    className={`rounded-full border px-3 py-1.5 text-xs transition ${
                      selected.includes(i)
                        ? "border-brand-400 bg-brand-400/10 text-brand-200"
                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/30"
                    }`}
                  >
                    {i}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label>Approximate budget</Label>
              <div className="mt-3 flex flex-wrap gap-2">
                {budgets.map((b) => (
                  <button
                    type="button"
                    key={b}
                    onClick={() => setBudget(b)}
                    className={`rounded-full border px-3 py-1.5 text-xs transition ${
                      budget === b
                        ? "border-accent-400 bg-accent-500/10 text-accent-400"
                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/30"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <Label>Tell us about the project</Label>
              <textarea
                name="message"
                rows={5}
                required
                placeholder="What are you trying to ship? What's getting in the way?"
                className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
              />
            </div>

            <button type="submit" className="btn-primary group w-full justify-center sm:w-auto">
              Send message
              <Send className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-xs font-medium uppercase tracking-widest text-slate-400">
      {children}
    </span>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
      />
    </label>
  );
}
