import { useRef } from 'react';
import { navigation } from '../content';
import { mediaHref, pageHref, type PageId } from '../routes';

export function Brand({ page }: { page: PageId }) {
  return (
    <a className="brand" href={pageHref(page, 'inicio')} aria-label="SICAFIN, inicio">
      <img src={mediaHref(page, 'sicafin.png')} width="43" height="25" alt="" />
      <span>SICAFIN</span>
    </a>
  );
}

export function SiteHeader({ page }: { page: PageId }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const links = navigation.filter(link => link.id !== 'contacto');
  const contact = pageHref(page, 'contacto');

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand page={page} />
        <nav className="desktop-nav" aria-label="Navegación principal">
          {links.map(({ id, label }) => (
            <a key={id} href={pageHref(page, id)} aria-current={page === id ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
        <a className="header-contact" href={contact} aria-current={page === 'contacto' ? 'page' : undefined}>
          Contacto <span aria-hidden="true">↗</span>
        </a>
        <details className="mobile-nav" ref={menu} onKeyDown={event => {
          if (event.key !== 'Escape' || !menu.current?.open) return;
          menu.current.open = false;
          menu.current.querySelector('summary')?.focus();
        }}>
          <summary>Menú</summary>
          <nav aria-label="Navegación principal">
            {navigation.map(({ id, label }) => (
              <a key={id} href={pageHref(page, id)} aria-current={page === id ? 'page' : undefined}>{label}</a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
