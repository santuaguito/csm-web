"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "@phosphor-icons/react";

export default function Benefits({ dict }: { dict: any }) {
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
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 20,
      },
    },
  };

  const benefitsList = [
    { text: dict.benefits.b1, number: "01" },
    { text: dict.benefits.b2, number: "02" },
    { text: dict.benefits.b3, number: "03" },
  ];

  return (
    <section id="benefits" className="w-full bg-zinc-950 py-32 px-4 md:px-12 relative overflow-hidden border-t border-white/5 scroll-mt-24">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] bg-slate-100/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-[1400px] mx-auto z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", stiffness: 90, damping: 20 }}
          className="mb-24 flex items-center justify-between"
        >
          <h2 className="text-4xl md:text-6xl tracking-tighter font-bold text-white max-w-lg leading-tight">
            {dict.benefits.title}
          </h2>
          <div className="hidden md:block w-32 h-[1px] bg-emerald-500/50" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {benefitsList.map((benefit, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="relative group bg-[#080808] border border-white/10 rounded-[2.5rem] p-10 hover:border-emerald-500/30 transition-all duration-500 overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
            >
              <div className="absolute top-0 right-0 p-8 text-5xl font-mono font-bold text-white/5 group-hover:text-emerald-500/10 transition-colors duration-500 pointer-events-none select-none">
                {benefit.number}
              </div>
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-8 border border-white/10">
                <CheckCircle weight="fill" className="w-6 h-6 text-emerald-400" />
              </div>
              <p className="text-xl text-zinc-300 font-medium leading-relaxed max-w-xs group-hover:text-white transition-colors duration-300">
                {benefit.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
