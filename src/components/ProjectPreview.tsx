'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import type { projects } from '@/data/projects';
import { Icon } from './Icons';

export default function ProjectPreview({ project }: { project: (typeof projects)[number] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const t = useTranslations('projects');
  const { id, image, title, width, height, url } = project;
  return (
    <>
      <button
        className={'preview ' + id}
        type="button"
        aria-haspopup="dialog"
        aria-label={t('preview', { title })}
        onClick={() => ref.current?.showModal()}
      >
        <Image src={image} alt="" width={width} height={height} unoptimized />
      </button>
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
          <a className="btn primary" href={url} target="_blank" rel="noopener noreferrer">
            {t(id === 'clave' ? 'visit' : 'code')}
            <Icon name="arrow" />
          </a>
        </div>
      </dialog>
    </>
  );
}
