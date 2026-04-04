"use client";
import { motion } from "framer-motion";
import { WhatsappLogo } from "@phosphor-icons/react";

export default function FloatingWhatsApp() {
  const phoneNumber = '5491122550800';

  return (
    <motion.div 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ 
        type: "spring", 
        stiffness: 260, 
        damping: 20, 
        delay: 1 
      }}
      className="fixed bottom-6 right-6 z-50 origin-bottom-right"
    >
      {/* Diffusion Shadow */}
      <div className="absolute inset-0 bg-emerald-500/40 rounded-full blur-xl scale-110 animate-pulse" />
      
      <motion.a
        href={`https://wa.me/${phoneNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-[1.25rem] shadow-[0_20px_40px_-5px_rgba(37,211,102,0.5)] border border-white/20"
        aria-label="Contact us on WhatsApp"
        style={{ borderRadius: '1.25rem' }}
      >
        <WhatsappLogo weight="fill" className="w-9 h-9" />
      </motion.a>
    </motion.div>
  );
}
