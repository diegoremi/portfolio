import { Icon } from './Icons';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function About() {
  const t = useTranslations('about');
  return (
    <section id="about" className="section about">
      <Image src="/foto_diego_2026.jpeg" alt="Diego Remicio" width={218} height={257} />
      <div>
        <h2>
          {t('title')}
          <span>.</span>
        </h2>
        <p>{t('p1')}</p>
        <p>{t('p2')}</p>
        <p>{t('p3')}</p>
        <details>
          <summary>
            {t('background')}
            <Icon name="chevron" />
          </summary>
          <dl>
            {(['upn', 'cibertec', 'anthropic', 'databricks'] as const).map((id) => (
              <div key={id}>
                <dt>
                  {t(id + '.name')}
                  <span>{t(id + '.date')}</span>
                </dt>
                <dd>{t(id + '.description')}</dd>
              </div>
            ))}
            <div>
              <dt>{t('languages')}</dt>
              <dd>{t('proficiency')}</dd>
            </div>
          </dl>
        </details>
      </div>
    </section>
  );
}
