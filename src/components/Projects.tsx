import { useTranslations } from 'next-intl';
import { projects } from '@/data/projects';
import { Icon } from './Icons';
import ProjectPreview from './ProjectPreview';

export default function Projects() {
  const t = useTranslations('projects');
  return (
    <section id="projects" aria-labelledby="work-title">
      <div className="section-head">
        <h2 id="work-title">
          {t('title')}
          <span>.</span>
        </h2>
        <p className="geo">
          <Icon name="pin" size={16} />
          {t('location')}
        </p>
      </div>
      <div className="deck">
        {projects.map((project) => (
          <ProjectPreview key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
