import type { ReactNode } from 'react';
import { pageHref, type PageId } from '../routes';
import { StageIcon, type StageIconName } from './StageIcon';

const pageIcons = {
  producto: 'window',
  socios: 'people',
  nosotros: 'discover',
  novedades: 'record',
  estadisticas: 'chart',
  normativa: 'close',
  contacto: 'message',
} satisfies Record<Exclude<PageId, 'inicio'>, StageIconName>;

export function PageHeading({ page, label, title, description, children }: {
  page: Exclude<PageId, 'inicio'>;
  label: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <header className={`page-heading page-heading--${page}`}>
      <div className="container page-heading-inner">
        <nav className="breadcrumb" aria-label="Ubicación">
          <a href={pageHref(page, 'inicio')}>Inicio</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{label}</span>
        </nav>
        <h1>{title}</h1>
        <p>{description}</p>
        {children}
        <div className="page-emblem" aria-hidden="true"><StageIcon name={pageIcons[page]} /></div>
      </div>
    </header>
  );
}
