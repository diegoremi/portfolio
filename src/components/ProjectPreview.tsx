'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import type { projects } from '@/data/projects';
import { Icon } from './Icons';

export default function ProjectPreview({ project }: { project: (typeof projects)[number] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const t = useTranslations('projects');
  const { id, image, title, width, height, url, techs } = project;

  return (
    <article className="card">
      <div className={'preview ' + id}>
        <Image src={image} alt="" width={width} height={height} unoptimized />
      </div>
      <div className="info">
        <p className="kind">{t(id + '.type')}</p>
        <h3>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={t('preview', { title })}
            onClick={() => ref.current?.showModal()}
          >
            {title}
            <Icon name="expand" size={19} />
          </button>
        </h3>
        <p className="brief">{t(id + '.description')}</p>
        <p className="tech">{techs.join(' · ')}</p>
      </div>
      <dialog
        ref={ref}
        aria-labelledby={id + '-title'}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div className="modal-inner">
          <div className="section-head">
            <h3 id={id + '-title'}>{title}</h3>
            <button type="button" aria-label={t('close')} onClick={() => ref.current?.close()}>
              <Icon name="close" size={22} />
            </button>
          </div>
          <Image src={image} alt={t(id + '.alt')} width={width} height={height} unoptimized />
          <p>{t(id + '.detail')}</p>
          {!url && <p className="sample">{t('sample')}</p>}
          <a className="btn primary" href={url ?? image} target="_blank" rel="noopener noreferrer">
            {t(url ? 'visit' : 'fullSize')}
            <Icon name="arrow" />
          </a>
        </div>
      </dialog>
    </article>
  );
}
