import { getDict, isLang } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import { Assessment } from '@/components/Assessment';

export default function AssessmentPage({ params }: { params: { lang: string } }) {
  if (!isLang(params.lang)) notFound();
  const t = getDict(params.lang);
  return <Assessment lang={params.lang} t={t} />;
}
