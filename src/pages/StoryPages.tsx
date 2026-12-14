import { PageHeading } from '../components/PageHeading';
import { examples } from '../content';
import { mediaHref, pageHref } from '../routes';

export function AboutPage() {
  return (
    <>
      <PageHeading page="nosotros" label="Nosotros" title="Cómo nació SICAFIN."
        description="El proyecto parte de una necesidad concreta de las entidades de ahorro: conectar el trabajo de socios, caja y contabilidad." />
      <section className="container story-layout">
        <figure className="story-image">
          <img src={mediaHref('nosotros', 'loja.jpg')} alt="Vista nocturna de Loja con la ciudad y sus montañas" width="1440" height="810" />
          <figcaption>Loja, Ecuador</figcaption>
        </figure>
        <div className="prose">
          <h2>Del registro diario al sistema de escritorio</h2>
          <p>SICAFIN tomó Apache Fineract como referencia funcional y desarrolló una aplicación de escritorio para los flujos de ahorro, crédito y ventanilla de entidades ecuatorianas.</p>
          <p>A la instalación local se sumó una modalidad de ventanilla conectada. Con ella, varios puestos autorizados pueden trabajar con el servidor de su entidad en los flujos habilitados de caja.</p>
          <a className="text-link" href={pageHref('nosotros', 'producto')}>Ver el sistema <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </>
  );
}

export function PartnersPage() {
  return (
    <>
      <PageHeading page="socios" label="Socios" title="SICAFIN en tu entidad."
        description="Tres escenarios ilustrativos para entender cómo podría incorporarse a una caja de ahorro o cooperativa." />
      <section className="container detail-section" aria-labelledby="escenarios">
        <h2 id="escenarios">Escenarios de uso</h2>
        <dl className="definition-list">
          {examples.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}
        </dl>
        <a className="text-link" href={pageHref('socios', 'producto', 'modalidades')}>Comparar modalidades <span aria-hidden="true">→</span></a>
      </section>
    </>
  );
}
