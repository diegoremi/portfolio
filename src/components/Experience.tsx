import { useTranslations } from 'next-intl';
import { experiences } from '@/data/experience';
import { Icon } from './Icons';

export default function Experience() {
  const t = useTranslations('experience');
  return (
    <section id="experience" className="section">
      <div className="section-head">
        <h2>
          {t('title')}
          <span>.</span>
        </h2>
        <a
          className="external"
          href="https://www.linkedin.com/in/diego-remicio/details/experience/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn <Icon name="arrow" />
        </a>
      </div>
      <ol className="timeline">
        {experiences.map(({ id, company, client, role }) => (
          <li key={id}>
            <p className="period">{t(id + '.date')}</p>
            <div>
              <h3>
                {company}
                {client && <span> · {client}</span>}
              </h3>
              <p className="job">{role}</p>
            </div>
            <p>{t(id + '.summary')}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
