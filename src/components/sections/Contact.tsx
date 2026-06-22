import { ArrowUpRight, Mail, RadioTower } from "lucide-react";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-lg border border-white/10 bg-white/[0.045] p-7">
          <Logo />
          <h2 className="mt-10 text-3xl font-semibold text-white md:text-5xl">
            Open a channel with the unpronounced signal.
          </h2>
          <p className="mt-5 leading-8 text-slate-300">
            Request a resonance brief, commission a fictional system layer, or
            invite JFA;LKJD KBE into another speculative interface.
          </p>
        </div>
        <div className="rounded-lg border border-cyan-200/20 bg-[#071018] p-7 shadow-2xl shadow-cyan-950/20">
          <div className="flex h-12 w-12 items-center justify-center rounded-md bg-cyan-200/10 text-cyan-100 ring-1 ring-cyan-200/30">
            <RadioTower className="h-5 w-5" aria-hidden="true" />
          </div>
          <dl className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-slate-400">Frequency</dt>
              <dd className="mt-2 text-lg text-white">58.003 / shadow band</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-slate-400">Relay</dt>
              <dd className="mt-2 text-lg text-white">Detroit dark fiber node</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-slate-400">Response</dt>
              <dd className="mt-2 text-lg text-white">Within one lore cycle</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-slate-400">Format</dt>
              <dd className="mt-2 text-lg text-white">Signal brief or artifact map</dd>
            </div>
          </dl>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-emerald-200 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-white"
              href="mailto:signal@jfa-lkjd.kbe?subject=JFA%3BLKJD%20KBE%20signal%20request"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {site.email}
            </a>
            <a
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:border-white/40 hover:bg-white/10"
              href={site.repo}
              target="_blank"
              rel="noreferrer"
            >
              Source channel
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
