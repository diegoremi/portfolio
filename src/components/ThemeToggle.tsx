'use client';

import { useTheme } from 'next-themes';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Icon } from './Icons';

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const t = useTranslations('theme');
  useEffect(() => setMounted(true), []);
  const target = mounted && resolvedTheme === 'light' ? 'dark' : 'light';
  return (
    <button
      type="button"
      className="theme"
      aria-label={t(target)}
      title={t(target)}
      onClick={() => setTheme(target)}
    >
      <Icon name={target === 'light' ? 'sun' : 'moon'} size={20} />
      <span>{t(target)}</span>
    </button>
  );
}
