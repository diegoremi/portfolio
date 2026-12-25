import { useTranslations } from 'next-intl';
import { services } from '@/data/services';
import { Icon } from './Icons';

export default function Services() {
  const t = useTranslations('services');
  return (
    <section id="services" className="section split">
      <h2>
        {t('title')}
        <span>.</span>
      </h2>
      <div>
        {services.map((id) => (
          <details key={id}>
            <summary>
              {t('items.' + id + '.title')}
              <Icon name="chevron" />
            </summary>
            <p>{t('items.' + id + '.description')}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
