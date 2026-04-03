'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Locale, i18n } from '../i18n/config';
import './Navbar.css';

export default function Navbar({ dict, lang }: { dict: any, lang: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const switchLocaleUrl = (newLocale: string) => {
    if (!pathname) return '/';
    const segments = pathname.split('/');
    segments[1] = newLocale;
    return segments.join('/');
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link href={`/${lang}`} className="navbar-logo">
          CSM<span>Web</span>
        </Link>

        <ul className="navbar-links">
          <li><a href="#services">{dict.navigation.services}</a></li>
          <li><a href="#benefits">{dict.navigation.benefits}</a></li>
          <li><a href="#contact">{dict.navigation.contact}</a></li>
        </ul>

        <div className="navbar-lang-switcher">
          {i18n.locales.map((loc) => (
            <Link
              key={loc}
              href={switchLocaleUrl(loc)}
              className={`lang-btn ${lang === loc ? 'active' : ''}`}
            >
              {loc.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
