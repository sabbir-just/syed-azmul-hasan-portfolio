"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="section-rule">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading
          index="4"
          label="PROJECTS"
          title="Selected Work"
          description="Applied research and engineering across computer vision, model compression, and scientific machine learning."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="group relative flex flex-col overflow-hidden rounded-sm border border-navy-900/10 bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/40 hover:shadow-[0_12px_32px_-12px_rgba(11,27,51,0.25)] dark:border-paper/10 dark:bg-navy-950 dark:hover:border-gold-400/40"
            >
              <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-gold-400 to-gold-600 transition-transform duration-500 group-hover:scale-x-100" />
              <span
                aria-hidden
                className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[7rem] font-medium leading-none text-navy-900/[0.04] transition-colors group-hover:text-gold-500/10 dark:text-paper/[0.04]"
              >
                {p.id}
              </span>
              <span className="ms-index">{p.id}</span>
              <h3 className="mt-4 font-display text-xl font-medium leading-snug text-navy-950 dark:text-paper">
                {p.title}
              </h3>
              <p className="mt-3 flex-1 text-[14px] leading-relaxed text-navy-600 dark:text-paper/60">
                {p.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-sm bg-navy-50 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-navy-600 dark:bg-paper/5 dark:text-paper/55"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
