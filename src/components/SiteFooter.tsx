import { docHref, pageHref, type PageId } from '../routes';
import { DemoLink } from './DemoLink';
import { Brand } from './SiteHeader';

const groups = [
  { label: 'SICAFIN', links: [
    { page: 'producto', label: 'Producto' },
    { page: 'socios', label: 'Socios' },
    { page: 'nosotros', label: 'Nosotros' },
  ] },
  { label: 'Recursos', links: [
    { page: 'novedades', label: 'Novedades' },
    { page: 'estadisticas', label: 'Estadísticas' },
    { page: 'normativa', label: 'Marco regulatorio' },
    { page: 'contacto', label: 'Contacto' },
  ] },
] as const;

export function SiteFooter({ page }: { page: PageId }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Brand page={page} />
          <p>Software de escritorio para cajas de ahorro y comunales en Ecuador.</p>
          <DemoLink className="text-link" />
        </div>
        {groups.map(({ label, links }) => (
          <nav key={label} aria-label={label === 'SICAFIN' ? 'Enlaces de SICAFIN' : 'Recursos'}>
            <p>{label}</p>
            {links.map(item => <a key={item.page} href={pageHref(page, item.page)}>{item.label}</a>)}
            {label === 'Recursos' && (
              <a href={docHref(page, 'Manual-de-Usuario-SICAFIN.pdf')} download="Manual-de-Usuario-SICAFIN.pdf">
                Manual de usuario (PDF)
              </a>
            )}
          </nav>
        ))}
      </div>
    </footer>
  );
}
