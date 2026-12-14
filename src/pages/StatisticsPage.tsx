import { PageHeading } from '../components/PageHeading';
import { sectorFigures, seps } from '../content';

export function StatisticsPage() {
  return (
    <>
      <PageHeading page="estadisticas" label="Estadísticas" title="Inclusión financiera en Ecuador."
        description="Sector financiero popular y solidario. Datos de la SEPS con corte a marzo de 2026." />
      <section className="container detail-section" aria-label="Indicadores publicados por la SEPS">
        <dl className="figure-grid">
          {sectorFigures.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <a className="text-link" href={seps.statistics}>Portal Estadístico de la SEPS <span aria-hidden="true">↗</span></a>
      </section>
    </>
  );
}
