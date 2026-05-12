'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { AssessmentResult, Lang, MaturityCategory } from '@/lib/types';
import { CalendlyEmbed } from './CalendlyEmbed';

type Dict = any;

function formatNumber(n: number, lang: Lang) {
  try {
    return new Intl.NumberFormat(lang === 'az' ? 'az-AZ' : lang === 'ru' ? 'ru-RU' : 'en-US').format(
      Math.round(n),
    );
  } catch {
    return n.toString();
  }
}

const CATEGORY_GRADIENT: Record<MaturityCategory, string> = {
  Starter: 'from-[#8E8E93] to-[#48484A]',
  Explorer: 'from-[#5AC8FA] to-[#0071E3]',
  Adopter: 'from-[#5E5CE6] to-[#0071E3]',
  Leader: 'from-[#AF52DE] to-[#5E5CE6]',
};

export function ResultCard({ lang, t }: { lang: Lang; t: Dict }) {
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('aiReadinessResult');
      if (raw) setResult(JSON.parse(raw));
    } catch {}
    const timer = setTimeout(() => setShowResult(true), 2400);
    return () => clearTimeout(timer);
  }, []);

  if (!result) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <p className="text-ink/60">{t.errors.submit}</p>
        <Link href={`/${lang}`} className="btn-ghost mt-6">
          {t.intake.back}
        </Link>
      </main>
    );
  }

  if (!showResult) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-ink/60 animate-pulse" />
            <span className="w-2 h-2 rounded-full bg-ink/60 animate-pulse [animation-delay:150ms]" />
            <span className="w-2 h-2 rounded-full bg-ink/60 animate-pulse [animation-delay:300ms]" />
          </div>
          <h2 className="text-display font-light">{t.analyzing.title}</h2>
          <p className="mt-3 text-ink/50">{t.analyzing.subtitle}</p>
        </motion.div>
      </main>
    );
  }

  const cat = result.category;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.28, 0.16, 0.22, 1] }}
        className="w-full max-w-page mx-auto"
      >
        <div className="text-center">
          <span
            className={`inline-block px-6 py-2 rounded-pill text-white text-sm tracking-widest uppercase bg-gradient-to-r ${CATEGORY_GRADIENT[cat]}`}
          >
            {t.result.category[cat]}
          </span>
          <h1 className="mt-8 text-hero font-thin tabular-nums">{result.score}</h1>
          <p className="text-ink/40 text-sm uppercase tracking-widest mt-2">{t.result.scoreLabel}</p>
          <p className="mt-6 text-xl text-ink/70 font-light max-w-2xl mx-auto">
            {t.result.categoryDescription[cat]}
          </p>
        </div>

        <div className="mt-20 grid sm:grid-cols-3 gap-6">
          <Metric label={t.result.metrics.hours} value={formatNumber(result.hoursSavedPerYear, lang)} />
          <Metric
            label={t.result.metrics.money}
            value={'$' + formatNumber(result.moneySavedPerYearUsd, lang)}
          />
          <Metric label={t.result.metrics.weeks} value={String(result.weeksToFirstResults)} />
        </div>

        <p className="mt-16 text-center text-ink/60">{t.result.sentToEmail}</p>

        <div className="mt-24 text-center max-w-2xl mx-auto">
          <h2 className="text-display font-light">{t.result.calendlyHeading}</h2>
          <p className="mt-3 text-ink/60">{t.result.calendlySubtitle}</p>
        </div>

        <div className="mt-10">
          <CalendlyEmbed lang={lang} />
        </div>

        <div className="mt-16 flex justify-center">
          <Link href={`/${lang}`} className="btn-ghost">
            {t.result.again}
          </Link>
        </div>
      </motion.div>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="card text-center">
      <div className="text-4xl sm:text-5xl font-light tabular-nums">{value}</div>
      <div className="mt-3 text-ink/50 text-sm tracking-wide">{label}</div>
    </div>
  );
}
