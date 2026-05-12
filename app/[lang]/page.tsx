import Link from 'next/link';
import { getDict, isLang } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import { HeroReveal } from '@/components/HeroReveal';

export default function HeroPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const t = getDict(params.lang);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-white to-mist">
      <HeroReveal>
        <h1 className="text-hero font-light text-ink max-w-4xl mx-auto">{t.hero.title}</h1>
        <p className="mt-6 text-xl sm:text-2xl text-ink/60 font-light max-w-2xl mx-auto">
          {t.hero.subtitle}
        </p>
        <div className="mt-12">
          <Link href={`/${params.lang}/assessment`} className="btn-primary text-lg px-10 py-4">
            {t.hero.cta}
          </Link>
        </div>
        <p className="mt-6 text-sm text-ink/40">{t.hero.note}</p>
      </HeroReveal>
    </main>
  );
}
