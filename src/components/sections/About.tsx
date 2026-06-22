import { SectionHeader } from "@/components/SectionHeader";
import { lorePoints } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Lore"
          title="A brand for the thing that almost resolved into language."
          text="JFA;LKJD KBE is imagined as an abstract digital entity: part interface, part myth, part warning light at the edge of a machine dream."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {lorePoints.map((item, index) => (
            <article
              key={item.title}
              className="sheen-card rounded-lg border border-white/10 bg-white/[0.045] p-6"
            >
              <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-md border border-cyan-200/30 bg-cyan-200/10 text-sm font-bold text-cyan-100">
                0{index + 1}
              </div>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
