"use client";

import { motion } from "framer-motion";
import { Compass, Lightning, MagnifyingGlass, CheckCircle } from "@phosphor-icons/react";

export default function Services({ dict }: { dict: any }) {
  // Bento 2.0 specs
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 90, damping: 20 } }
  };

  return (
    <section id="services" className="relative w-full bg-[#f9fafb] text-zinc-950 py-32 px-4 md:px-12 rounded-t-[3rem] -mt-10 z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          <h2 className="text-4xl md:text-6xl tracking-tighter font-bold max-w-sm leading-[1.1]">
            {dict.services.title}
          </h2>
          <div className="flex flex-col justify-end">
             <p className="text-zinc-500 text-lg md:text-xl max-w-md">
               We replace generic outputs with metric-based architecture, hardware accelerated performance, and structural purity.
             </p>
          </div>
        </motion.div>
        
        {/* Asymmetrical Bento Grid */}
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
             show: { transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6"
        >
          {/* Main Large Card */}
          <motion.div variants={cardVariants} className="md:col-span-8 bg-white border border-slate-200/50 rounded-[2.5rem] p-10 md:p-14 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full blur-[80px] group-hover:bg-emerald-50 transition-colors duration-700" />
            <Compass weight="duotone" className="w-12 h-12 text-zinc-900 mb-8" />
            <h3 className="text-3xl font-semibold tracking-tight mb-4">{dict.services.design.title}</h3>
            <p className="text-zinc-500 leading-relaxed max-w-lg text-lg">
              {dict.services.design.desc}
            </p>
            {/* Perpetual micro-interaction container */}
            <div className="mt-12 w-full h-32 border border-slate-100 rounded-3xl bg-slate-50/50 flex items-center justify-center overflow-hidden">
               <motion.div 
                 animate={{ x: ["0%", "-100%"] }} 
                 transition={{ ease: "linear", duration: 15, repeat: Infinity }}
                 className="flex gap-4 min-w-max"
               >
                 {[...Array(6)].map((_, i) => (
                   <div key={i} className="px-6 py-3 rounded-xl bg-white border border-slate-200 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                     Architecture
                   </div>
                 ))}
               </motion.div>
            </div>
          </motion.div>

          {/* Vertical Stack List (The Intelligent List Concept) */}
          <motion.div variants={cardVariants} className="md:col-span-4 flex flex-col gap-6">
            <div className="flex-1 bg-white border border-slate-200/50 rounded-[2.5rem] p-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] focus-within:ring-2 ring-emerald-500/20 transition-all">
              <Lightning weight="duotone" className="w-10 h-10 text-zinc-900 mb-6" />
              <h3 className="text-2xl font-semibold tracking-tight mb-3">{dict.services.performance.title}</h3>
              <p className="text-zinc-500 leading-relaxed text-sm">
                {dict.services.performance.desc}
              </p>
            </div>
            <div className="flex-1 bg-white border border-slate-200/50 rounded-[2.5rem] p-10 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.03)] hover:scale-[1.02] transition-transform duration-500">
              <MagnifyingGlass weight="duotone" className="w-10 h-10 text-zinc-900 mb-6" />
              <h3 className="text-2xl font-semibold tracking-tight mb-3">{dict.services.seo.title}</h3>
              <p className="text-zinc-500 leading-relaxed text-sm">
                {dict.services.seo.desc}
              </p>
            </div>
          </motion.div>

          {/* Full Width Benefits Row */}
          <motion.div variants={cardVariants} className="md:col-span-12 bg-zinc-950 text-white border border-zinc-900 rounded-[2.5rem] p-10 md:p-14 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.2)] mt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-center">
              <div className="md:col-span-1">
                <h3 className="text-3xl font-bold tracking-tight text-white mb-2">{dict.benefits.title}</h3>
                <div className="w-12 h-1 bg-emerald-500 rounded-full" />
              </div>
              <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8">
                {[dict.benefits.b1, dict.benefits.b2, dict.benefits.b3].map((benefit, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <CheckCircle weight="fill" className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-zinc-400 font-medium">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
