import { useTranslations } from 'next-intl';
import { LinkedInIcon, GithubIcon, Icon } from './Icons';

export default function Contact() {
  const t = useTranslations('contact');
  return (
    <section id="contact" className="section contact">
      <h2>
        {t('title')}
        <span>.</span>
      </h2>
      <p>{t('description')}</p>
      <div className="actions">
        <a className="btn primary" href={'mailto:' + t('email')}>
          {t('email')}
          <Icon name="arrow" />
        </a>
        <a
          href="https://www.linkedin.com/in/diego-remicio/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedInIcon size={23} />
        </a>
        <a
          href="https://github.com/diegoremi"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <GithubIcon size={25} />
        </a>
      </div>
    </section>
  );
}
