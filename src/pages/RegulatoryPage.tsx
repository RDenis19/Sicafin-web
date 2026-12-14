import { PageHeading } from '../components/PageHeading';
import { seps } from '../content';

export function RegulatoryPage() {
  return (
    <>
      <PageHeading page="normativa" label="Marco regulatorio" title="Referencias oficiales para cajas de ahorro."
        description="Trámites, normativa y registros públicos de la Superintendencia de Economía Popular y Solidaria (SEPS)." />
      <section className="container detail-section regulatory-grid" aria-label="Recursos regulatorios">
        <article className="prose">
          <h2>Constitución y requisitos</h2>
          <p>En su catálogo de servicios, la SEPS reúne los requisitos de constitución y las normas aplicables a cajas comunales y cajas de ahorro.</p>
          <a className="text-link" href={seps.constitution}>Consultar el trámite oficial <span aria-hidden="true">↗</span></a>
        </article>
        <article className="prose">
          <h2>Verificación de entidades</h2>
          <p>El catastro oficial permite consultar el estado de las entidades bajo supervisión. Cada entidad verifica ante la SEPS los requisitos y el permiso que le corresponden.</p>
          <a className="text-link" href={seps.register}>Consultar el catastro <span aria-hidden="true">↗</span></a>
        </article>
      </section>
    </>
  );
}
