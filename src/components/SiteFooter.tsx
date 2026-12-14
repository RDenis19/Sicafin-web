import { pageHref, type PageId } from '../routes';
import { Brand } from './SiteHeader';

const resources = [
  { page: 'producto', label: 'Producto' },
  { page: 'novedades', label: 'Novedades' },
  { page: 'estadisticas', label: 'Estadísticas' },
  { page: 'normativa', label: 'Marco regulatorio' },
  { page: 'contacto', label: 'Contacto' },
] as const;

export function SiteFooter({ page }: { page: PageId }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Brand page={page} />
          <p>Software para cajas de ahorro<br />y cajas comunales en Ecuador.</p>
        </div>
        <nav aria-label="Enlaces del pie de página">
          {resources.map(item => <a key={item.page} href={pageHref(page, item.page)}>{item.label}</a>)}
        </nav>
      </div>
    </footer>
  );
}
