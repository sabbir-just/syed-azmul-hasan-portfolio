"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { publications, publicationSummary, type Publication } from "@/lib/data";

const filters: { key: string; label: string; test: (p: Publication) => boolean }[] = [
  { key: "all", label: "All", test: () => true },
  { key: "journal", label: "Journal articles", test: (p) => p.id.startsWith("J") },
  { key: "review", label: "Under review", test: (p) => p.id.startsWith("M") },
  { key: "conf", label: "Conference", test: (p) => p.id.startsWith("C") },
];

const statusStyle: Record<string, string> = {
  Published:
    "border-gold-500 bg-gold-500 text-paper dark:border-gold-400 dark:bg-gold-400 dark:text-navy-950",
  Accepted:
    "border-gold-500/50 bg-gold-50 text-gold-700 dark:border-gold-400/40 dark:bg-gold-400/10 dark:text-gold-300",
  "Under Review":
    "border-navy-900/15 bg-transparent text-navy-500 dark:border-paper/15 dark:text-paper/50",
};

export function Publications() {
  const [filter, setFilter] = useState("all");
  const active = filters.find((f) => f.key === filter)!;
  const shown = publications.filter(active.test);

  return (
    <section id="publications" className="section-rule bg-navy-50/60 dark:bg-navy-900/30">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading
          index="5"
          label="PUBLICATIONS"
          title="Publications & Manuscripts"
          description={publicationSummary}
        />

        <div role="tablist" aria-label="Filter publications" className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => {
            const count = publications.filter(f.test).length;
            const on = f.key === filter;
            return (
              <button
                key={f.key}
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(f.key)}
                className={`rounded-full border px-4 py-1.5 text-[12.5px] font-medium transition-colors ${
                  on
                    ? "border-navy-900 bg-navy-900 text-paper dark:border-paper dark:bg-paper dark:text-navy-950"
                    : "border-navy-900/15 text-navy-700 hover:border-gold-500 hover:text-gold-700 dark:border-paper/15 dark:text-paper/70 dark:hover:border-gold-400 dark:hover:text-gold-400"
                }`}
              >
                {f.label}
                <span className="ml-1.5 font-mono text-[11px] opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        <ol className="divide-y divide-navy-900/10 border-y border-navy-900/10 dark:divide-paper/10 dark:border-paper/10">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((pub) => (
              <motion.li
                key={pub.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group flex flex-col gap-3 py-6 transition-colors sm:flex-row sm:items-start sm:justify-between sm:gap-8"
              >
                <div className="flex gap-4">
                  <span className="w-6 shrink-0 font-mono text-xs text-gold-500 dark:text-gold-400">
                    {pub.id}
                  </span>
                  <div className="max-w-2xl">
                    <p className="text-balance font-body text-[15px] font-medium leading-snug text-navy-900 transition-colors group-hover:text-navy-700 dark:text-paper">
                      {pub.title}
                    </p>
                    <p className="mt-1.5 text-[13px] italic text-navy-600 dark:text-paper/60">
                      {pub.venue} ·{" "}
                      <span className={pub.role === "First author" ? "font-semibold not-italic text-navy-800 dark:text-paper/80" : ""}>
                        {pub.role}
                      </span>
                    </p>
                    {pub.note && (
                      <p className="mt-2 inline-flex items-start gap-1.5 rounded-sm bg-gold-50 px-2 py-1 text-[12.5px] font-medium text-gold-700 dark:bg-gold-400/10 dark:text-gold-300">
                        <Award size={14} className="mt-0.5 shrink-0" />
                        {pub.note}
                      </p>
                    )}
                    {pub.doi && (
                      <a
                        href={pub.doi}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 flex w-fit items-center gap-1 font-mono text-[11px] text-navy-700 underline decoration-navy-300 underline-offset-4 hover:text-gold-600 dark:text-paper/70 dark:hover:text-gold-400"
                      >
                        {pub.doi.replace("https://doi.org/", "doi:")}
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>
                <span
                  className={`ml-10 inline-flex w-fit shrink-0 items-center rounded-sm border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest sm:ml-0 ${
                    statusStyle[pub.status] ?? statusStyle["Under Review"]
                  }`}
                >
                  {pub.status}
                </span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
      </div>
    </section>
  );
}
