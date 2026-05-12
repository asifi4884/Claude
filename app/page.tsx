'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SUPPORTED_LANGS, DEFAULT_LANG } from '@/lib/i18n';
import type { Lang } from '@/lib/types';

export default function Root() {
  const router = useRouter();

  useEffect(() => {
    function detect(): Lang {
      try {
        const stored = localStorage.getItem('lang');
        if (stored && (SUPPORTED_LANGS as string[]).includes(stored)) return stored as Lang;
      } catch {}
      const nav = (navigator.language || '').toLowerCase();
      for (const l of SUPPORTED_LANGS) {
        if (nav.startsWith(l)) return l;
      }
      return DEFAULT_LANG;
    }
    router.replace(`/${detect()}`);
  }, [router]);

  return null;
}
