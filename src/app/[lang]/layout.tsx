import type { Metadata } from 'next';
import { i18n } from '../../i18n/config';
import '../globals.css';
import Navbar from '../../components/Navbar';
import FloatingWhatsApp from '../../components/FloatingWhatsApp';
import Footer from '../../components/Footer';
import { getDictionary } from '../../i18n/get-dictionary';
import { Locale } from '../../i18n/config';

export const metadata: Metadata = {
  title: 'CSM Web | Premium Web Design',
  description: 'Elevate your digital identity. Premium websites optimized for SEO, speed, and conversion. Agency level UX/UI.',
};

export async function generateStaticParams() {
  return i18n.locales.map((locale: string) => ({ lang: locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <html lang={lang} suppressHydrationWarning>
      <body>
        <Navbar dict={dict} lang={lang as Locale} />
        {children}
        <FloatingWhatsApp />
        <Footer dict={dict} lang={lang as Locale} />
      </body>
    </html>
  );
}
