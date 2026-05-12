import az from '../locales/az.json';
import en from '../locales/en.json';
import ru from '../locales/ru.json';
import type { Lang } from './types';

export const SUPPORTED_LANGS: Lang[] = ['az', 'ru', 'en'];
export const DEFAULT_LANG: Lang = 'en';

type Dict = typeof en;

const dictionaries: Record<Lang, Dict> = { az: az as Dict, ru: ru as Dict, en };

export function getDict(lang: Lang): Dict {
  return dictionaries[lang] ?? dictionaries[DEFAULT_LANG];
}

export function isLang(value: string | undefined): value is Lang {
  return !!value && (SUPPORTED_LANGS as string[]).includes(value);
}

export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => {
    const v = vars[k];
    return v === undefined ? `{${k}}` : String(v);
  });
}
