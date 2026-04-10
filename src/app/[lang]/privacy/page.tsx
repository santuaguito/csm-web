import { getDictionary } from '../../../i18n/get-dictionary';
import { Locale } from '../../../i18n/config';
import Link from 'next/link';
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr';

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: Locale }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="min-h-screen bg-zinc-950 text-slate-50 pt-32 pb-24 px-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[10%] left-[20%] w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <Link 
          href={`/${lang}`} 
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-12 transition-colors border border-white/10 bg-white/5 px-4 py-2 rounded-full text-sm font-medium"
        >
          <ArrowLeft weight="bold" className="w-4 h-4" />
          Back Home
        </Link>
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-12 leading-tight">
          {dict.footer.privacycontent.title}
        </h1>
        
        <div className="space-y-8 text-lg text-zinc-300 leading-relaxed font-medium">
          <p className="bg-[#080808] border border-white/5 p-8 rounded-[2rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
            {dict.footer.privacycontent.p1}
          </p>
          <p className="bg-[#080808] border border-white/5 p-8 rounded-[2rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
            {dict.footer.privacycontent.p2}
          </p>
        </div>
      </div>
    </main>
  );
}
