"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { education, profile, researchInterests } from "@/lib/data";

const pillars = [
  {
    label: "Mathematics Foundation",
    detail:
      "Trained in rigorous proof, optimization, and formal reasoning — the discipline that underlies every model I build.",
  },
  {
    label: "Research Mindset",
    detail:
      "Comfortable with ambiguity, literature review, and hypothesis-driven experimentation rather than trial-and-error tuning.",
  },
  {
    label: "Analytical Thinking",
    detail:
      "Translate messy, real-world data into structured, decision-ready insight for technical and non-technical audiences alike.",
  },
  {
    label: "Corporate Readiness",
    detail:
      "About four years of tutoring, a national AI competition team lead role and treasury work have sharpened communication, accountability, and delivery under deadlines.",
  },
];

export function About() {
  return (
    <section id="about" className="section-rule">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading index="2" label="ABOUT" title="Biography" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr]">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-balance font-body text-[17px] leading-relaxed text-navy-700 dark:text-paper/70"
          >
            {profile.intro}
          </motion.p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                className="border-l-2 border-gold-400/60 pl-4"
              >
                <h3 className="font-display text-base font-medium text-navy-900 dark:text-paper">
                  {p.label}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-navy-600 dark:text-paper/60">
                  {p.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-12 border-t border-navy-900/10 pt-12 dark:border-paper/10 lg:grid-cols-[1fr_1fr]">
          <div>
            <h3 className="ms-index mb-6">EDUCATION</h3>
            <div className="space-y-6">
              {education.map((e) => (
                <div key={e.degree}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-lg font-medium text-navy-950 dark:text-paper">
                      {e.degree}
                    </p>
                    <span className="font-mono text-xs text-gold-600 dark:text-gold-400">
                      {e.years}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-navy-700 dark:text-paper/70">{e.institution}</p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-navy-600 dark:text-paper/60">
                    {e.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="ms-index mb-6">RESEARCH INTERESTS</h3>
            {(["primary", "secondary"] as const).map((k) => (
              <div key={k} className="mb-5">
                <p className="mb-2 font-mono text-[11px] uppercase tracking-widest text-navy-500 dark:text-paper/50">
                  {k}
                </p>
                <div className="flex flex-wrap gap-2">
                  {researchInterests[k].map((t) => (
                    <span
                      key={t}
                      className="rounded-sm border border-navy-900/15 px-2.5 py-1 text-[13px] text-navy-800 dark:border-paper/15 dark:text-paper/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
