import { useTranslations } from 'next-intl';
import { skillCategories } from '@/data/skills';
export default function Skills() {
  const t = useTranslations('skills');
  return (
    <section id="skills" className="section split">
      <h2>
        {t('title')}
        <span>.</span>
      </h2>
      <dl>
        {skillCategories.map(({ labelKey, skills }) => (
          <div key={labelKey}>
            <dt>{t(labelKey)}</dt>
            <dd>{skills.join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
