"use client";

import { useEffect, useState } from "react";
import { Menu, X, FileDown } from "lucide-react";
import { nav, profile } from "@/lib/data";
import { ThemeToggle } from "@/components/ThemeToggle";

// Sections not in the menu highlight the menu item they sit under.
const parentSection: Record<string, string> = {
  posters: "publications",
  leadership: "experience",
  certifications: "experience",
};

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < window.innerHeight * 0.4) setActive("");
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < window.innerHeight * 0.4) {
          setActive("");
          return;
        }
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActive(parentSection[e.target.id] ?? e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document
      .querySelectorAll("main section[id]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled
          ? "border-b border-navy-900/10 bg-paper/85 shadow-[0_1px_12px_rgba(11,27,51,0.06)] backdrop-blur-md dark:border-paper/10 dark:bg-navy-950/85"
          : "border-b border-transparent bg-paper/0 dark:bg-navy-950/0"
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-6">
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-medium tracking-tight text-navy-900 dark:text-paper"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-500/60 font-display text-[13px] text-gold-600 transition-colors group-hover:bg-gold-500 group-hover:text-paper dark:text-gold-400">
            SA
          </span>
          {profile.shortName}
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-1 font-body text-[12.5px] font-medium uppercase tracking-wide transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-gold-500 after:transition-all ${
                  isActive
                    ? "text-gold-600 after:w-full dark:text-gold-400"
                    : "text-navy-700/80 after:w-0 hover:text-gold-600 hover:after:w-full dark:text-paper/70 dark:hover:text-gold-400"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <ThemeToggle />
          <a
            href="/Syed_Azmul_Hasan_CV.pdf"
            className="inline-flex items-center gap-2 rounded-sm bg-navy-900 px-4 py-2 text-[13px] font-medium text-paper transition-colors hover:bg-gold-600 dark:bg-paper dark:text-navy-900 dark:hover:bg-gold-400"
          >
            <FileDown size={14} />
            Resume
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-navy-900/15 text-navy-900 dark:border-paper/15 dark:text-paper"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <div
        aria-hidden
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-gold-400 to-gold-600"
        style={{ width: `${progress * 100}%` }}
      />

      {open && (
        <div className="border-t border-navy-900/10 bg-paper px-6 py-4 dark:border-paper/10 dark:bg-navy-950 lg:hidden">
          <div className="flex flex-col gap-1">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2.5 font-body text-sm font-medium uppercase tracking-wide text-navy-800 dark:text-paper/80"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/Syed_Azmul_Hasan_CV.pdf"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-sm bg-navy-900 px-4 py-2.5 text-sm font-medium text-paper dark:bg-paper dark:text-navy-900"
            >
              <FileDown size={14} />
              Download Résumé
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
