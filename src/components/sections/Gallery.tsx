import type { LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { gallery } from "@/lib/content";

function GalleryArt({ variant }: { variant: string }) {
  const isOrbital = variant === "orbital";
  const isGarden = variant === "garden";
  const isField = variant === "field";

  return (
    <svg className="h-full w-full" viewBox="0 0 420 300" aria-hidden="true">
      <defs>
        <linearGradient id={`gallery-${variant}`} x1="20" x2="390" y1="24" y2="276">
          <stop offset="0" stopColor="#78f8ff" />
          <stop offset="0.38" stopColor="#a88bff" />
          <stop offset="0.68" stopColor="#6cffac" />
          <stop offset="1" stopColor="#ffc15c" />
        </linearGradient>
      </defs>
      <rect width="420" height="300" rx="8" fill="#060912" />
      <path
        d="M0 82h420M0 148h420M0 214h420M72 0v300M168 0v300M264 0v300M360 0v300"
        stroke="#ffffff"
        strokeOpacity=".07"
      />
      {isOrbital ? (
        <g fill="none" stroke={`url(#gallery-${variant})`}>
          <ellipse cx="210" cy="150" rx="140" ry="42" strokeWidth="2" />
          <ellipse
            cx="210"
            cy="150"
            rx="78"
            ry="128"
            strokeWidth="2"
            transform="rotate(35 210 150)"
          />
          <ellipse
            cx="210"
            cy="150"
            rx="110"
            ry="66"
            strokeWidth="1"
            transform="rotate(-20 210 150)"
          />
          <path d="M50 230c82-58 170-74 320-42" strokeOpacity=".68" />
        </g>
      ) : isGarden ? (
        <g fill="none" stroke={`url(#gallery-${variant})`} strokeLinecap="round">
          <path
            d="M104 250c28-83 67-132 117-150s83-47 94-82"
            strokeWidth="4"
          />
          <path d="M157 230c23-42 54-69 94-82" strokeWidth="2" />
          <path d="M221 100c37 19 63 52 76 98" strokeWidth="2" />
          <rect
            x="260"
            y="72"
            width="52"
            height="140"
            rx="7"
            fill="#101827"
            strokeWidth="2"
          />
          <circle cx="132" cy="212" r="7" fill="#6cffac" />
          <circle cx="205" cy="121" r="6" fill="#78f8ff" />
          <circle cx="296" cy="82" r="5" fill="#ffc15c" />
        </g>
      ) : isField ? (
        <g fill="none" stroke={`url(#gallery-${variant})`} strokeLinecap="round">
          <path d="M84 218 180 70l156 96-85 84Z" strokeWidth="2.5" />
          <path d="M84 218h167M180 70l71 180M336 166 84 218" strokeWidth="1.5" />
          <circle cx="180" cy="70" r="7" fill="#78f8ff" />
          <circle cx="336" cy="166" r="7" fill="#ffc15c" />
          <circle cx="251" cy="250" r="7" fill="#6cffac" />
        </g>
      ) : (
        <g fill="none" stroke={`url(#gallery-${variant})`} strokeLinecap="round">
          <path d="M78 205h266" strokeWidth="2" />
          <path d="M102 166h218M132 126h156M166 88h88" strokeWidth="5" />
          <path d="M96 205 170 88M324 205 250 88" strokeWidth="2" />
          <circle cx="132" cy="126" r="7" fill="#78f8ff" />
          <circle cx="288" cy="126" r="7" fill="#ffc15c" />
          <circle cx="210" cy="88" r="7" fill="#a88bff" />
        </g>
      )}
    </svg>
  );
}

type GalleryItem = {
  title: string;
  eyebrow: string;
  text: string;
  icon: LucideIcon;
  variant: string;
};

function GalleryCard({ item }: { item: GalleryItem }) {
  const Icon = item.icon;

  return (
    <figure className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.045]">
      <div className="aspect-[7/5]">
        <GalleryArt variant={item.variant} />
      </div>
      <figcaption className="p-5">
        <div className="flex items-center gap-3 text-sm font-semibold text-amber-100">
          <Icon className="h-4 w-4" aria-hidden="true" />
          {item.eyebrow}
        </div>
        <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
        <p className="mt-3 leading-7 text-slate-300">{item.text}</p>
      </figcaption>
    </figure>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Visual Archive"
          title="Four states of the entity under observation."
          text="Each panel turns the original keystream into a different artifact: memory, growth, orbit, and witness."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {gallery.map((item) => (
            <GalleryCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
