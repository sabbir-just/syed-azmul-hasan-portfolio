"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Award, Github, Linkedin, Mail } from "lucide-react";
import { highlights, profile } from "@/lib/data";
import { CountUp } from "@/components/CountUp";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.09, duration: 0.6, ease: "easeOut" },
  }),
};

export function Hero() {
  return (
    <section
      id="home"
      className="grid-faint relative overflow-hidden border-b border-navy-900/10 dark:border-paper/10"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-gold-300/20 blur-3xl dark:bg-gold-500/10"
        animate={{ x: [0, 60, -20, 0], y: [0, 40, 80, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-navy-200/40 blur-3xl dark:bg-navy-600/20"
        animate={{ x: [0, -50, 20, 0], y: [0, -60, -20, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="container-page relative grid grid-cols-1 gap-14 py-20 sm:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-32">
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-6 flex flex-wrap items-center gap-4"
          >
            <span className="ms-index">§1 — CANDIDATE PROFILE</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to Master&apos;s programmes &amp; analyst roles
            </span>
          </motion.p>

          <h1
            aria-label={profile.name}
            className="relative w-fit text-balance font-display text-5xl font-medium leading-[1.05] tracking-tight text-navy-950 dark:text-paper sm:text-6xl lg:text-7xl"
          >
            {profile.name.split(" ").map((word, i) => (
              <span key={word} aria-hidden className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                  {"\u00a0"}
                </motion.span>
              </span>
            ))}
            <motion.span
              aria-hidden
              className="absolute -bottom-2 left-0 h-[3px] w-24 origin-left bg-gradient-to-r from-gold-400 to-gold-600"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.7, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
          </h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-xl font-body text-base font-medium text-navy-700 dark:text-paper/70 sm:text-lg"
          >
            {profile.headline}
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-5 max-w-xl text-balance font-body text-[15px] leading-relaxed text-navy-600 dark:text-paper/60"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="/Syed_Azmul_Hasan_CV.pdf"
              className="inline-flex items-center gap-2 rounded-sm bg-navy-900 px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-gold-600 dark:bg-paper dark:text-navy-900 dark:hover:bg-gold-400"
            >
              Download CV
            </a>
            <a
              href="#research"
              className="inline-flex items-center gap-2 rounded-sm border border-navy-900/20 px-5 py-3 text-sm font-medium text-navy-900 transition-colors hover:border-gold-500 hover:text-gold-600 dark:border-paper/20 dark:text-paper dark:hover:border-gold-400 dark:hover:text-gold-400"
            >
              View Research
              <ArrowRight size={14} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-navy-700 underline decoration-navy-300 underline-offset-4 transition-colors hover:text-gold-600 dark:text-paper/70 dark:decoration-paper/30 dark:hover:text-gold-400"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="mt-9 flex items-center gap-5"
          >
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-navy-600 transition-colors hover:text-gold-600 dark:text-paper/60 dark:hover:text-gold-400"
            >
              <Linkedin size={19} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-navy-600 transition-colors hover:text-gold-600 dark:text-paper/60 dark:hover:text-gold-400"
            >
              <Github size={19} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="text-navy-600 transition-colors hover:text-gold-600 dark:text-paper/60 dark:hover:text-gold-400"
            >
              <Mail size={19} />
            </a>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={6}
            className="mt-12 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-sm border border-navy-900/10 bg-navy-900/10 dark:border-paper/10 dark:bg-paper/10 sm:grid-cols-4"
          >
            {highlights.map((h) => (
              <div key={h.label} className="bg-paper/90 px-4 py-4 dark:bg-navy-950/90">
                <dt className="sr-only">{h.label}</dt>
                <dd className="font-mono text-2xl font-medium text-navy-950 dark:text-paper">
                  <CountUp value={h.value} />
                </dd>
                <dd aria-hidden className="mt-1 text-[11px] leading-tight text-navy-500 dark:text-paper/50">
                  {h.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-3 -z-10 border border-gold-400/40" />
          <div className="absolute -inset-6 -z-20 bg-gradient-to-br from-gold-200/40 via-transparent to-navy-200/40 blur-2xl dark:from-gold-500/10 dark:to-navy-700/30" />
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-[-1.5rem] top-8 z-10 flex items-center gap-2 rounded-sm border border-gold-500/40 bg-paper px-3 py-2 shadow-lg dark:bg-navy-900">
            <Award size={16} className="text-gold-500" />
            <div className="leading-tight">
              <p className="text-[11px] font-semibold text-navy-900 dark:text-paper">Session Best Paper</p>
              <p className="font-mono text-[9px] uppercase tracking-wider text-navy-500 dark:text-paper/50">IEEE WIECON-ECE 2026</p>
            </div>
          </motion.div>

          <Image
            src="/Sabbir%20formal%20pic.png"
            alt="Syed Azmul Hasan"
            width={400}
            height={500}
            priority
            className="aspect-[4/5] w-full object-cover"
          />

          <div className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-navy-500 dark:text-paper/40">
            <span>Fig. 1</span>
            <span>{profile.location}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
