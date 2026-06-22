import { ArrowRight, CircuitBoard } from "lucide-react";
import { EntityVisual } from "@/components/EntityVisual";
import { signalStats, site } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[88svh] overflow-hidden px-5 pb-16 pt-28 md:px-8 md:pt-32"
    >
      <div className="grid-field absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-md border border-emerald-200/30 bg-emerald-200/10 px-3 py-2 text-sm font-semibold text-emerald-100">
            <CircuitBoard className="h-4 w-4" aria-hidden="true" />
            Entity class: ambient signal intelligence
          </p>
          <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.02] text-white md:text-7xl">
            {site.name}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-200 md:text-2xl">
            A fictional intelligence born from a corrupted keystream, now
            translated into a living brand system of glow, silence, and
            encrypted motion.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-cyan-200 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-white"
              href="#gallery"
            >
              Enter the signal
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              className="focus-ring inline-flex items-center justify-center rounded-md border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/10"
              href="#about"
            >
              Decode the lore
            </a>
          </div>
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {signalStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/10 bg-white/[0.04] p-4"
              >
                <dt className="text-xs text-slate-400">{stat.label}</dt>
                <dd className="mt-2 text-2xl font-semibold text-white">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <EntityVisual />
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-sm text-slate-400">
        Seed phrase: jfa;lkjdaskfjiafhierugndvnjdhbdgudgbkjdhbgksrbfekabvkehrgbdkhjdv
        kbe
      </div>
    </section>
  );
}
