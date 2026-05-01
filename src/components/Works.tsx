"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";

const works = [
  { name: "El Buen Anfitrión", url: "https://elbuenanfitrion.com/", type: "Web" },
  { name: "Clorinda Editorial", url: "https://clorindaeditorial.com/index.php/productos-digitales/", type: "E-Commerce" },
  { name: "Belladonna", url: "https://belladonna.com.ar/", type: "Web" },
  { name: "Salva Tienda de Ropa", url: "https://salvatiendaderopa.mitiendanube.com/", type: "E-Commerce" },
  { name: "La Cueva del Soldador", url: "https://lacuevadelsoldador.com.ar/", type: "E-Commerce" },
];

export default function Works({ dict }: { dict: any }) {
  return (
    <section id="works" className="relative w-full bg-zinc-950 text-white py-32 px-4 md:px-12 rounded-t-[3rem] -mt-10 z-30 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          <h2 className="text-4xl md:text-6xl tracking-tighter font-bold max-w-sm leading-[1.1]">
            {dict.works.title}
          </h2>
          <div className="flex flex-col justify-end">
             <p className="text-zinc-400 text-lg md:text-xl max-w-md">
               {dict.works.subtitle}
             </p>
          </div>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {works.map((work, i) => (
            <motion.a
              key={i}
              href={work.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group block bg-white/5 border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 transition-colors"
            >
              <div className="flex justify-between items-start mb-12">
                <span className="px-3 py-1 bg-white/10 text-xs font-medium rounded-full text-zinc-300">
                  {work.type}
                </span>
                <div className="w-10 h-10 bg-white text-zinc-950 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowUpRight weight="bold" className="w-5 h-5" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-white mb-2">{work.name}</h3>
              <p className="text-zinc-500 text-sm">{new URL(work.url).hostname}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
