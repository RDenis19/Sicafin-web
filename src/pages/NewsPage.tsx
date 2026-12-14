import { PageHeading } from '../components/PageHeading';
import { news } from '../content';
import { pageHref } from '../routes';

export function NewsPage() {
  return (
    <>
      <PageHeading page="novedades" label="Novedades" title="Publicaciones de SICAFIN."
        description="Comunicados del producto y referencias para equipos de cajas de ahorro." />
      <section className="container detail-section" aria-label="Publicaciones">
        <ul className="news-list">
          {news.map(({ title, category, summary, body, link }) => (
            <li key={title}>
              <article>
                <p className="article-category">{category}</p>
                <div>
                  <h2>{title}</h2>
                  <p>{summary}</p>
                  <details>
                    <summary>Leer publicación <span className="visually-hidden">sobre {title}</span></summary>
                    <p>{body}</p>
                    <a className="text-link" href={pageHref('novedades', link.page, link.fragment)}>{link.label}</a>
                  </details>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
