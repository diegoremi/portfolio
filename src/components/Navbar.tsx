'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import { Icon, Monogram } from './Icons';

const sections = ['projects', 'experience', 'about', 'contact'] as const;

export default function Navbar() {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('projects');
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const anchors = sections.map((id) => document.getElementById(id));
    function highlight() {
      const bottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5;
      const reached = anchors.filter((el) => el && el.getBoundingClientRect().top < 160);
      setActive(bottom ? 'contact' : (reached.at(-1)?.id ?? 'projects'));
    }
    highlight();
    window.addEventListener('scroll', highlight, { passive: true });
    return () => window.removeEventListener('scroll', highlight);
  }, []);
  useEffect(() => {
    if (!open) return;
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function close() {
      setOpen(false);
    }
    const desktop = window.matchMedia('(min-width: 821px)');
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  return (
    <header
      className="topbar"
      ref={header}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap bar">
        <a className="logo" href="#hero" aria-label="Diego Remicio" onClick={() => setOpen(false)}>
          <Monogram />
        </a>
        <div className="settings">
          <LanguageSwitcher />
          <div className="wide">
            <ThemeToggle />
          </div>
          <button
            ref={toggle}
            className="menu"
            type="button"
            aria-controls="navigation"
            aria-expanded={open}
            aria-label={t(open ? 'closeMenu' : 'openMenu')}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
        <nav id="navigation" className={open ? 'expanded' : ''} aria-label={t('label')}>
          {sections.map((id) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {t(id)}
            </a>
          ))}
          <div className="compact">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
