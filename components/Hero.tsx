"use client";

import { motion } from "framer-motion";

const lineEase = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <div className="relative z-20 flex h-full w-full flex-col items-center justify-between px-8 py-10 md:px-14 md:py-14">
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: lineEase }}
        className="flex w-full items-center justify-between text-[10px] uppercase tracking-[0.35em] text-white/55"
      >
        <span className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold-500 animate-pulse-glow" />
          Atelier · MMXXVI
        </span>
        <span className="hidden md:block">No. 001 — Première</span>
        <span>Édition limitée</span>
      </motion.header>

      <div className="flex w-full flex-1 flex-col items-center justify-center">
        <motion.div
          initial={{ opacity: 0, letterSpacing: "0.6em" }}
          animate={{ opacity: 1, letterSpacing: "0.45em" }}
          transition={{ duration: 1.4, delay: 0.3, ease: lineEase }}
          className="mb-8 text-[10px] uppercase tracking-[0.45em] text-gold-400/80"
        >
          A premium digital overture
        </motion.div>

        <div className="relative">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: lineEase }}
            className="hairline absolute -top-6 left-1/2 h-px w-40 -translate-x-1/2 origin-center"
          />

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(14px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.6, delay: 0.45, ease: lineEase }}
            className="text-gradient-gold font-display text-[14vw] leading-[0.9] tracking-tight md:text-[10vw] lg:text-[160px]"
            style={{ fontWeight: 400 }}
          >
            Hello, World
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.7, ease: lineEase }}
            className="hairline mt-6 h-px w-64 origin-center mx-auto"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1, ease: lineEase }}
          className="mt-10 max-w-md text-center font-display text-lg italic text-white/65 md:text-xl"
        >
          “A single phrase, hand-set in gold,
          <br />
          rendered in living light.”
        </motion.p>
      </div>

      <motion.footer
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 1.2, ease: lineEase }}
        className="flex w-full flex-col items-center gap-6 md:flex-row md:justify-between"
      >
        <div className="glass rounded-full px-5 py-2 text-[10px] uppercase tracking-[0.35em] text-white/70">
          Crafted in 24-karat pixels
        </div>

        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-white/45">
          <span>Numéro</span>
          <span className="font-display text-gold-400 text-base normal-case tracking-normal">
            01 / 01
          </span>
          <span className="hidden md:inline">·</span>
          <span className="hidden md:inline">Signed &amp; sealed</span>
        </div>

        <div className="glass rounded-full px-5 py-2 text-[10px] uppercase tracking-[0.35em] text-white/70">
          USD 50,000 · Reserved
        </div>
      </motion.footer>
    </div>
  );
}
