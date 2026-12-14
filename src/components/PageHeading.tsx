import { pageHref, type PageId } from '../routes';

export function PageHeading({ page, label, title, description }: {
  page: PageId; label: string; title: string; description: string;
}) {
  return (
    <header className="container page-heading">
      <nav className="breadcrumb" aria-label="Ubicación">
        <a href={pageHref(page, 'inicio')}>Inicio</a><span aria-hidden="true">/</span><span aria-current="page">{label}</span>
      </nav>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
