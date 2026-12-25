import { useTranslations } from 'next-intl';
import { Icon } from './Icons';

export default function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="wrap">
      <p>{t('copyright', { year: new Date().getFullYear() })}</p>
      <a href="#hero" aria-label={t('top')}>
        <Icon name="up" size={20} />
      </a>
    </footer>
  );
}
