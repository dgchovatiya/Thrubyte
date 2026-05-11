import Link from "next/link";

export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <span
        className="relative inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 via-accent-500 to-pink-500 p-[1px]"
        style={{ width: size, height: size }}
      >
        <span className="flex h-full w-full items-center justify-center rounded-[10px] bg-ink-950">
          <svg
            viewBox="0 0 24 24"
            width={size * 0.6}
            height={size * 0.6}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white"
          >
            <path d="M4 7h16" />
            <path d="M12 7v13" />
            <path d="M7 13l5 4 5-4" className="text-brand-300" stroke="url(#g)" />
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="24" y2="24">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-tight text-white">
          Thrubyte
        </span>
        <span className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
          Studio
        </span>
      </span>
    </Link>
  );
}
