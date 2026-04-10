import Link from 'next/link';

export default function Footer({ dict, lang }: { dict: any, lang: string }) {
  return (
    <footer className="w-full bg-zinc-950 border-t border-white/5 py-12 px-6">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 group cursor-default">
          <div className="w-6 h-6 bg-white/10 rounded border border-white/20 flex items-center justify-center">
             <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">
            CSM<span className="text-zinc-500 font-light ml-1">Web</span>
          </span>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-6 text-sm font-medium text-zinc-500">
          <Link href={`/${lang}/privacy`} className="hover:text-white transition-colors">
            {dict.footer.privacy}
          </Link>
          <p className="cursor-default hover:text-zinc-400 transition-colors">
            &copy; {new Date().getFullYear()} {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
