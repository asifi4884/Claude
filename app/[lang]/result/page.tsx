import { getDict, isLang } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import { ResultCard } from '@/components/ResultCard';

export default function ResultPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const t = getDict(params.lang);
  return <ResultCard lang={params.lang} t={t} />;
}
