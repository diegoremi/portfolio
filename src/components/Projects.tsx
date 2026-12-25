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
          <article className="card" key={project.id}>
            <ProjectPreview project={project} />
            <div className="info">
              <p className="kind">{t(project.id + '.type')}</p>
              <h3>
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  {project.title}
                  <Icon name="arrow" size={20} />
                </a>
              </h3>
              <p className="brief">{t(project.id + '.description')}</p>
              <p className="tech">{project.techs.join(' · ')}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
