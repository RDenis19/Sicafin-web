import { PageHeading } from '../components/PageHeading';
import { sectorFigures, seps } from '../content';

export function StatisticsPage() {
  return (
    <>
      <PageHeading page="estadisticas" label="Estadísticas" title="Inclusión financiera en Ecuador"
        description="Tres indicadores del sector financiero popular y solidario publicados por la SEPS, con corte a marzo de 2026." />
      <section className="container section" aria-labelledby="indicadores">
        <div className="section-heading"><h2 id="indicadores">Depósitos, crédito y cobertura</h2></div>
        <ul className="figure-grid">
          {sectorFigures.map(({ name, label, value }) => (
            <li className="surface-card figure" key={name}>
              <h3>{name}</h3>
              <p className="figure-value">{value}</p>
              <p>{label}</p>
            </li>
          ))}
        </ul>
        <div className="data-note">
          <p><strong>Cómo leer las cifras.</strong> Los dos primeros indicadores se refieren a población adulta. El tercero mide dónde vive la población en relación con los puntos de atención. Son datos del sector, no cifras de usuarios de SICAFIN.</p>
          <a className="text-link" href={seps.statistics}>Portal Estadístico de la SEPS <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </>
  );
}
