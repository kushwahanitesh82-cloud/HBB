import { useTranslation } from 'react-i18next';
import type { BilingualList, BilingualText, Lang } from '../types/agriculture';

export function useLang() {
  const { i18n, t } = useTranslation();
  const lang: Lang = i18n.language === 'en' ? 'en' : 'hi';

  const pick = (text?: BilingualText | null): string => {
    if (!text) return '';
    return text[lang] || text.hi || text.en || '';
  };

  const pickList = (list?: BilingualList | null): string[] => {
    if (!list) return [];
    return list[lang] || list.hi || list.en || [];
  };

  const toggleLang = () => {
    i18n.changeLanguage(lang === 'hi' ? 'en' : 'hi');
  };

  const setLang = (next: Lang) => {
    i18n.changeLanguage(next);
  };

  return { lang, t, pick, pickList, toggleLang, setLang };
}
