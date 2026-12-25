'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import type { projects } from '@/data/projects';
import { Icon } from './Icons';

export default function ProjectPreview({ project }: { project: (typeof projects)[number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const t = useTranslations('projects');
  const { id, image, title, width, height, techs } = project;
  const demo = 'video' in project;

  function open(play: boolean) {
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
    // Native controls remain available if the browser blocks playback.
    if (play) void player.current?.play().catch(() => {});
  }

  return (
    <article className="card">
      <button
        className={'preview ' + id}
        type="button"
        aria-haspopup="dialog"
        aria-label={
          demo ? t('play', { title }) + ' · ' + project.duration : t('preview', { title })
        }
        onClick={() => open(demo)}
      >
        <Image src={image} alt="" width={width} height={height} unoptimized />
        {demo && (
          <span className="duration" aria-hidden="true">
            <Icon name="play" size={14} /> {project.duration}
          </span>
        )}
      </button>
      <div className="info">
        <p className="kind">{t(id + '.type')}</p>
        <h3>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={t(demo ? 'read' : 'preview', { title })}
            onClick={() => open(false)}
          >
            {title}
            <Icon name="expand" size={19} />
          </button>
        </h3>
        <p className="brief">{t(id + '.description')}</p>
        <p className="tech">{techs.join(' · ')}</p>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={id + '-title'}
        onClose={() => player.current?.load()}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="modal-inner">
          <div className="section-head">
            <h3 id={id + '-title'}>{title}</h3>
            <button type="button" aria-label={t('close')} onClick={() => dialog.current?.close()}>
              <Icon name="close" size={22} />
            </button>
          </div>
          {demo ? (
            <figure>
              <video
                ref={player}
                src={project.video}
                poster={image}
                width={width}
                height={height}
                controls
                playsInline
                muted
                preload="none"
                aria-label={t(id + '.alt')}
                aria-describedby={id + '-caption'}
              />
              <figcaption id={id + '-caption'}>
                {t('sample')}{' '}
                <a href={image} target="_blank" rel="noopener noreferrer">
                  {t('fullSize')}
                </a>
              </figcaption>
            </figure>
          ) : (
            <Image src={image} alt={t(id + '.alt')} width={width} height={height} unoptimized />
          )}
          <p>{t(id + '.detail')}</p>
          {!demo && (
            <a className="btn primary" href={project.url} target="_blank" rel="noopener noreferrer">
              {t('visit')}
              <Icon name="arrow" />
            </a>
          )}
        </div>
      </dialog>
    </article>
  );
}
