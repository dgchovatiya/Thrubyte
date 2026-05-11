import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center pt-32">
      <div className="container-x text-center">
        <p className="font-display text-[120px] font-semibold leading-none text-gradient sm:text-[180px]">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
          This page took a wrong turn.
        </h1>
        <p className="mt-4 text-slate-300">
          The URL you opened doesn&apos;t exist — or it has shipped to a new home.
        </p>
        <Link href="/" className="btn-primary mt-8 inline-flex">
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </section>
  );
}
