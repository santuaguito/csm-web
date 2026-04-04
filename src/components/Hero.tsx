"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";

export default function Hero({ dict }: { dict: any }) {
  // Staggered orchestration logic
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 20,
      },
    },
  };

  return (
    <section className="relative min-h-[100dvh] w-full flex items-center overflow-hidden bg-zinc-950 px-4 md:px-12 py-24 md:py-0 border-b border-white/5">
      {/* Background Noise & Lighting */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[600px] h-[400px] bg-white/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center z-10 relative">
        {/* Left Aligned Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="md:col-span-7 lg:col-span-6 flex flex-col items-start gap-8"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-zinc-300 tracking-wide uppercase">CSM Studio • Web Elite</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[1.05] text-slate-50 font-bold">
            {dict.hero.title1} <br />
            <span className="text-zinc-500 relative">
              {dict.hero.title2}
              <span className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-emerald-200 bg-clip-text text-transparent opacity-80 mix-blend-screen" />
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-zinc-400 max-w-[50ch] leading-relaxed">
            {dict.hero.subtitle}
          </motion.p>

          <motion.div variants={itemVariants} className="flex items-center gap-6 mt-4">
            <a href="#contact" className="group flex items-center justify-center gap-2 bg-slate-50 text-zinc-950 px-8 py-4 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-[0.98] active:scale-95 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
              {dict.hero.cta}
              <ArrowRight weight="bold" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#services" className="text-zinc-400 text-sm font-medium hover:text-white transition-colors">
              Explore Architecture
            </a>
          </motion.div>
        </motion.div>

        {/* Right Aligned Asymmetric Asset / Glass Bento Stack */}
        <div className="md:col-span-5 lg:col-span-6 lg:ml-12 relative w-full h-[500px] md:h-[700px] hidden md:flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 80, damping: 25, delay: 0.4 }}
            className="absolute z-20 top-1/4 right-0 w-[80%] h-64 liquid-glass-heavy rounded-[2.5rem] p-6 flex flex-col justify-between"
          >
             <div className="flex justify-between items-start">
               <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                 <div className="w-4 h-4 bg-emerald-400 rounded-full" />
               </div>
               <div className="flex gap-2">
                 <div className="w-2 h-2 rounded-full bg-white/20" />
                 <div className="w-2 h-2 rounded-full bg-white/20" />
               </div>
             </div>
             <div className="space-y-3">
               <div className="h-4 w-1/3 bg-white/20 rounded-full" />
               <div className="h-4 w-2/3 bg-white/10 rounded-full" />
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 20, delay: 0.6 }}
            className="absolute z-10 bottom-1/4 left-0 w-[70%] h-72 liquid-glass rounded-[2rem] p-8"
          >
            <div className="w-full h-full border border-dashed border-white/20 rounded-2xl flex items-center justify-center">
               <span className="text-xs text-white/40 tracking-widest uppercase">System Metric</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
