import { PageHeading } from '../components/PageHeading';
import { StageIcon } from '../components/StageIcon';
import { news } from '../content';
import { pageHref } from '../routes';

export function NewsPage() {
  return (
    <>
      <PageHeading page="novedades" label="Novedades" title="Guías y novedades de SICAFIN"
        description="Encuentra cómo preparar la instalación, qué revisar antes del cierre de caja y dónde consultar las referencias oficiales del sector." />
      <section className="container section news-layout" aria-label="Publicaciones">
        <ul className="news-list">
          {news.map(({ title, category, summary, body, link }) => (
            <li key={title}>
              <article>
                <p className="article-category">{category}</p>
                <h2>{title}</h2>
                <p>{summary}</p>
                <details>
                  <summary>Leer publicación <span className="visually-hidden">sobre {title}</span></summary>
                  <p>{body}</p>
                  <a className="text-link" href={pageHref('novedades', link.page, link.fragment)}>{link.label}</a>
                </details>
              </article>
            </li>
          ))}
        </ul>
        <aside className="action-panel prose">
          <span className="icon-tile"><StageIcon name="chart" /></span>
          <h2>Datos del sector</h2>
          <p>Consulta los indicadores de inclusión financiera que publica la SEPS para Ecuador.</p>
          <a className="text-link" href={pageHref('novedades', 'estadisticas')}>Ver estadísticas <span aria-hidden="true">→</span></a>
        </aside>
      </section>
    </>
  );
}
