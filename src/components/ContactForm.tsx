'use client';
import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChatCircleText } from '@phosphor-icons/react';

export default function ContactForm({ dict }: { dict: any }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      const phoneNumber = '5491122550800';
      const text = `Hola!%0A%0A*Mi nombre es:* ${formData.name}%0A*Mi correo:* ${formData.email}%0A*Consulta:* ${formData.message}`;
      const url = `https://wa.me/${phoneNumber}?text=${text}`;
      window.open(url, '_blank');
      setIsSubmitting(false);
      setFormData({ name: '', email: '', message: '' });
    }, 600);
  };

  return (
    <section id="contact" className="w-full bg-zinc-950 py-32 px-4 md:px-12 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-20">
         <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 relative z-10">
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 80, damping: 20 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span className="text-xs font-semibold text-zinc-300 tracking-wider uppercase">Let's Connect</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-6 leading-none">
              {dict.contact.title}
            </h2>
            <p className="text-xl text-zinc-400 max-w-md leading-relaxed">
              {dict.contact.subtitle} We don't just build websites; we engineer digital velocity.
            </p>
          </motion.div>
        </div>
        
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ type: "spring", stiffness: 70, damping: 20, delay: 0.2 }}
        >
          <form className="bg-[#0a0a0a] border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-[0_20px_40px_-5px_rgba(0,0,0,0.4)]" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-8">
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-zinc-300 ml-1 tracking-wide">{dict.contact.name}</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Elena Rodriguez"
                  className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] transition-all duration-300"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-zinc-300 ml-1 tracking-wide">{dict.contact.email}</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="elena@domain.com"
                  className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] transition-all duration-300"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-zinc-300 ml-1 tracking-wide">{dict.contact.message}</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={4} 
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Detail your architectural requirements..."
                  className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] transition-all duration-300 resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="mt-2 group flex items-center justify-between w-full bg-white text-zinc-950 px-6 py-4 rounded-xl font-semibold text-sm transition-all duration-300 hover:bg-zinc-100 active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100"
              >
                <div className="flex items-center gap-2">
                  <ChatCircleText weight="fill" className="w-5 h-5" />
                  {isSubmitting ? 'Connecting...' : dict.contact.submit}
                </div>
                {!isSubmitting && <ArrowRight weight="bold" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
