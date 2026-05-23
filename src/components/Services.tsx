import { useTranslations } from 'next-intl';
import { services } from '@/data/services';

export default function Services() {
  const t = useTranslations('services');

  return (
    <section id="services" className="px-6 py-24 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <h2 className="flex items-baseline gap-2 text-2xl font-bold tracking-tight text-[var(--foreground)]">
          <span className="font-mono text-base font-normal text-[var(--accent)]">04.</span>
          {t('title')}
        </h2>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
          {t('description')}
        </p>

        <div className="hover-dim mt-8 -mx-5 grid gap-1 sm:grid-cols-2">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-lg px-5 py-4 transition-colors duration-200 hover:bg-[var(--surface)]"
            >
              <h3 className="text-sm font-semibold text-[var(--foreground)]">
                {t(`items.${service}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {t(`items.${service}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

