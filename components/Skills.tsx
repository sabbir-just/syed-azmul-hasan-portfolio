"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { skills } from "@/lib/data";

export function Skills() {
  const groups = Object.entries(skills);

  return (
    <section id="skills" className="section-rule">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading index="10" label="SKILLS" title="Technical Toolkit" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(([group, items], i) => (
            <motion.div
              key={group}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
              className="rounded-sm border border-navy-900/10 p-6 transition-colors hover:border-gold-500/40 dark:border-paper/10 dark:hover:border-gold-400/40"
            >
              <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-gold-600 dark:text-gold-400">
                <span className="h-px w-4 bg-gold-500" />
                {group}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item, j) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: 0.15 + i * 0.06 + j * 0.04, duration: 0.35, ease: "easeOut" }}
                    whileHover={{ y: -2 }}
                    className="cursor-default rounded-sm bg-navy-50 px-2.5 py-1 font-body transition-colors hover:bg-gold-100 hover:text-gold-700 dark:hover:bg-gold-400/15 dark:hover:text-gold-300 text-[13px] text-navy-800 dark:bg-paper/5 dark:text-paper/75"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
