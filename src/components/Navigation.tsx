import { Radio } from "lucide-react";
import { Logo } from "@/components/Logo";
import { navItems } from "@/lib/content";

export function Navigation() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050507]/80 backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-cyan-200 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to content
      </a>
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8"
        aria-label="Primary navigation"
      >
        <a href="#home" className="focus-ring rounded-md">
          <Logo />
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-md text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          className="focus-ring inline-flex items-center gap-2 rounded-md border border-cyan-200/40 bg-cyan-200/10 px-3 py-2 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-200/20"
          href="#contact"
        >
          <Radio className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Tune In</span>
        </a>
      </nav>
    </header>
  );
}
