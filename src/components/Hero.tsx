import { useLocale, useTranslations } from 'next-intl';
import { Icon } from './Icons';
import { jobTitle, focus } from '@/data/profile';
import Sunset from './Sunset';

export default function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale();
  return (
    <section id="hero" aria-labelledby="name">
      <div className="wrap intro">
        <p className="status">{t('availability')}</p>
        <h1 id="name">Diego Remicio</h1>
        <p className="role">
          {jobTitle}{' '}
          <span className="specialty">
            <span className="separator">| </span>
            {focus}
          </span>
        </p>
        <p className="summary">{t('description')}</p>
        <div className="actions">
          <a className="btn primary" href="#projects">
            {t('work')} <Icon name="down" size={17} />
          </a>
          <a
            className="btn"
            href={'/cv/Diego_Remicio_CV_' + locale.toUpperCase() + '.pdf'}
            download={`Diego-Remicio-CV-2027-${locale.toUpperCase()}.pdf`}
          >
            {t('downloadCV')} <Icon name="save" size={17} />
          </a>
        </div>
      </div>
      <Sunset />
    </section>
  );
}
