'use client';

import { useEffect } from 'react';

const CALENDLY_URL = 'https://calendly.com/asifibrahimov/intro';

export function CalendlyEmbed({ lang }: { lang: string }) {
  useEffect(() => {
    if (document.querySelector('script[data-calendly]')) return;
    const s = document.createElement('script');
    s.src = 'https://assets.calendly.com/assets/external/widget.js';
    s.async = true;
    s.dataset.calendly = '1';
    document.body.appendChild(s);
  }, []);

  const url = `${CALENDLY_URL}?hide_event_type_details=1&hide_gdpr_banner=1&primary_color=0071e3${
    lang ? `&locale=${lang === 'az' ? 'en' : lang}` : ''
  }`;

  return (
    <div
      className="calendly-inline-widget rounded-3xl overflow-hidden shadow-soft bg-white"
      data-url={url}
      style={{ minWidth: '320px', height: '720px' }}
    />
  );
}
