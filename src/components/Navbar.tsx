"use client";

import { useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { Locale, i18n } from '../i18n/config';

export default function Navbar({ dict, lang }: { dict: any, lang: Locale }) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  
  // Transform values for a "Dynamic Island" effect
  const navWidth = useTransform(scrollY, [0, 100], ["100%", "70%"], { clamp: true });
  const navY = useTransform(scrollY, [0, 100], [0, 20], { clamp: true });
  const navBorderRadius = useTransform(scrollY, [0, 100], ["0rem", "2rem"], { clamp: true });
  const navBackground = useTransform(scrollY, [0, 100], ["rgba(5, 5, 5, 0)", "rgba(5, 5, 5, 0.7)"], { clamp: true });
  const navBorder = useTransform(scrollY, [0, 100], ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.1)"], { clamp: true });

  const switchLocaleUrl = (newLocale: string) => {
    if (!pathname) return '/';
    const segments = pathname.split('/');
    segments[1] = newLocale;
    return segments.join('/');
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <motion.nav 
        style={{
          width: navWidth,
          y: navY,
          borderRadius: navBorderRadius,
          backgroundColor: navBackground,
          borderColor: navBorder,
          borderWidth: 1,
        }}
        className="backdrop-blur-xl pointer-events-auto shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] flex items-center justify-between px-6 py-4 transition-all duration-300 ease-out"
      >
        <Link href={`/${lang}`} className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center transition-transform group-hover:scale-95 group-active:scale-90">
             <div className="w-3 h-3 bg-zinc-950 rounded-full" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">
            CSM<span className="text-zinc-500 font-light ml-1">Web</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
          <li><Link href={`/${lang}#services`} className="hover:text-white transition-colors">{dict.navigation.services}</Link></li>
          <li><Link href={`/${lang}#benefits`} className="hover:text-white transition-colors">{dict.navigation.benefits}</Link></li>
          <li><Link href={`/${lang}#contact`} className="hover:text-white transition-colors">{dict.navigation.contact}</Link></li>
          <li><Link href={`/${lang}/privacy`} className="hover:text-white transition-colors">{dict.footer.privacy}</Link></li>
        </ul>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10">
            {i18n.locales.map((loc) => (
              <Link
                key={loc}
                href={switchLocaleUrl(loc)}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition-all duration-300 ${
                  lang === loc 
                    ? 'bg-white text-zinc-950 shadow-md scale-100' 
                    : 'text-zinc-500 hover:text-white scale-95 hover:scale-100'
                }`}
              >
                {loc.toUpperCase()}
              </Link>
            ))}
          </div>
          <Link href={`/${lang}#contact`} className="md:hidden px-4 py-2 bg-white text-black text-sm font-semibold rounded-full">
            {dict.navigation.contact}
          </Link>
        </div>
      </motion.nav>
    </div>
  );
}
