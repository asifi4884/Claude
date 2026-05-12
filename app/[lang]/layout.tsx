import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDict, isLang, SUPPORTED_LANGS } from '@/lib/i18n';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  if (!isLang(params.lang)) return {};
  const dict = getDict(params.lang);
  return { title: dict.meta.title, description: dict.meta.description };
}

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!isLang(params.lang)) notFound();
  return (
    <div className="min-h-screen">
      <header className="absolute top-0 left-0 right-0 z-20 px-6 sm:px-10 py-6 flex justify-end">
        <LanguageSwitcher current={params.lang} />
      </header>
      {children}
    </div>
  );
}
