'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SUPPORTED_LANGS } from '@/lib/i18n';
import type { Lang } from '@/lib/types';
import { useEffect } from 'react';

export function LanguageSwitcher({ current }: { current: Lang }) {
  const pathname = usePathname();

  useEffect(() => {
    try {
      localStorage.setItem('lang', current);
    } catch {}
  }, [current]);

  function buildHref(target: Lang) {
    if (!pathname) return `/${target}`;
    const parts = pathname.split('/');
    parts[1] = target;
    return parts.join('/') || `/${target}`;
  }

  return (
    <nav aria-label="Language" className="flex items-center gap-1 text-sm tracking-wide">
      {SUPPORTED_LANGS.map((lang, i) => (
        <span key={lang} className="flex items-center">
          {i > 0 && <span className="text-ink/30 mx-1">|</span>}
          <Link
            href={buildHref(lang)}
            className={
              'px-2 py-1 rounded-md transition ' +
              (lang === current ? 'text-ink font-medium' : 'text-ink/50 hover:text-ink')
            }
          >
            {lang.toUpperCase()}
          </Link>
        </span>
      ))}
    </nav>
  );
}
