import { PageHeading } from '../components/PageHeading';
import { StageIcon } from '../components/StageIcon';
import { seps } from '../content';

export function RegulatoryPage() {
  return (
    <>
      <PageHeading page="normativa" label="Marco regulatorio" title="Referencias oficiales para cajas de ahorro"
        description="Consulta trámites, normativa y registros públicos de la Superintendencia de Economía Popular y Solidaria (SEPS)." />
      <section className="container section" aria-label="Recursos regulatorios">
        <div className="regulatory-grid">
          <article className="surface-card">
            <span className="icon-tile"><StageIcon name="record" /></span>
            <h2>Constituir una caja</h2>
            <p>El catálogo de servicios de la SEPS reúne los requisitos y las normas aplicables a la constitución de cajas comunales y cajas de ahorro.</p>
            <a className="text-link" href={seps.constitution}>Consultar el trámite oficial <span aria-hidden="true">↗</span></a>
          </article>
          <article className="surface-card">
            <span className="icon-tile"><StageIcon name="discover" /></span>
            <h2>Buscar una entidad</h2>
            <p>Usa el catastro oficial para consultar la información pública de las entidades del sector financiero popular y solidario.</p>
            <a className="text-link" href={seps.register}>Consultar el catastro <span aria-hidden="true">↗</span></a>
          </article>
        </div>
        <div className="data-note">
          <p><strong>Qué aporta SICAFIN.</strong> La aplicación ayuda a registrar operaciones y consultar reportes. Los trámites y requisitos de cada caja se verifican directamente ante la SEPS.</p>
        </div>
      </section>
    </>
  );
}
