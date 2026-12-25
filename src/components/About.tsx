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
      </div>
    </section>
  );
}
