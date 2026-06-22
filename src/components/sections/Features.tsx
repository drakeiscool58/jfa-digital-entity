import { SectionHeader } from "@/components/SectionHeader";
import { features } from "@/lib/content";

export function Features() {
  return (
    <section id="features" className="signal-band px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Signal System"
          title="A coherent identity for an impossible machine."
          text="The concept turns nonsense into a polished sci-fi brand language: structured, accessible, and deliberately strange."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article
                key={feature.title}
                className="rounded-lg border border-white/10 bg-[#090d16]/80 p-6 shadow-2xl shadow-black/20"
              >
                <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-md bg-violet-200/12 text-violet-100 ring-1 ring-violet-200/20">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-300">{feature.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
