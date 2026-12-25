'use client';

import { useLocale, useTranslations } from 'next-intl';
import { routing, type Locale, usePathname, useRouter } from '@/i18n/routing';
import { Icon } from './Icons';

const languages = { en: 'English', es: 'Español', pt: 'Português' };

export default function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations('nav');
  const router = useRouter();
  const path = usePathname();

  return (
    <label className="language">
      <span aria-hidden="true">{locale.toUpperCase()}</span>
      <Icon name="chevron" size={14} />
      <select
        value={locale}
        aria-label={t('language')}
        onChange={(event) =>
          router.replace(path + window.location.hash, {
            locale: event.target.value as Locale,
            scroll: false,
          })
        }
      >
        {routing.locales.map((l) => (
          <option value={l} lang={l} key={l}>
            {languages[l]}
          </option>
        ))}
      </select>
    </label>
  );
}
