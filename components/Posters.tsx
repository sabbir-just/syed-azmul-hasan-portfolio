"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { posters } from "@/lib/data";

export function Posters() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="posters" className="section-rule">
      <div className="container-page py-20 sm:py-28">
        <SectionHeading
          index="6"
          label="PRESENTATIONS & POSTERS"
          title="Conference & Symposium Record"
        />

        <div ref={listRef} className="relative border-l border-navy-900/15 pl-8 dark:border-paper/15">
          <motion.span
            aria-hidden
            style={{ scaleY: lineScale }}
            className="absolute -left-px top-0 h-full w-[2px] origin-top bg-gradient-to-b from-gold-400 to-gold-600"
          />
          {posters.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="group relative pb-10 last:pb-0"
            >
              <span className="absolute -left-[2.31rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-gold-500 bg-paper transition-transform duration-300 group-hover:scale-150 dark:bg-navy-950" />
              <span className="font-mono text-xs text-navy-500 dark:text-paper/50">
                {p.year}
              </span>
              <p className="mt-1.5 max-w-2xl text-balance font-body text-[15px] leading-snug text-navy-900 dark:text-paper">
                {p.title}
              </p>
              <p className="mt-1 text-[13px] italic text-navy-600 dark:text-paper/60">
                {p.venue}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
