import Link from "next/link";
import Logo from "./Logo";
import { site } from "@/lib/site";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm text-slate-400">
              {site.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={site.social.twitter}
                aria-label="Twitter"
                className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href={site.social.linkedin}
                aria-label="LinkedIn"
                className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={site.social.github}
                aria-label="GitHub"
                className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:border-white/30 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Studio
            </p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <Link href="/#services" className="hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#work" className="hover:text-white">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-white">
                  Process
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Services
            </p>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>AI & Automation</li>
              <li>Web & Product</li>
              <li>Cloud & Platform</li>
              <li>Design & Strategy</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Get in touch
            </p>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-base text-white hover:text-brand-300"
            >
              <Mail className="h-4 w-4" />
              {site.email}
            </a>
            <p className="mt-3 text-sm text-slate-400">{site.location}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Thrubyte Studio. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-slate-300">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-slate-300">
              Terms
            </Link>
            <span className="text-slate-600">
              Engineered with care · Built on Next.js
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
