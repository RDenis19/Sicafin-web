import { DemoLink } from '../components/DemoLink';
import { PageHeading } from '../components/PageHeading';
import { StageIcon } from '../components/StageIcon';
import { examples, projectStory } from '../content';
import { pageHref } from '../routes';

export function AboutPage() {
  return (
    <>
      <PageHeading page="nosotros" label="Nosotros" title="Cómo nació SICAFIN"
        description="La idea empezó en nuestro primer ciclo universitario. Quisimos entender cómo una caja de ahorro registra a sus socios, atiende en ventanilla y revisa sus cuentas al final del día." />
      <section className="container detail-section editorial-grid" aria-labelledby="origen">
        <div>
          <h2 id="origen">Del aula a la tesis y al emprendimiento</h2>
          <p>Con cada ciclo entendimos mejor la operación de una caja y pudimos convertir lo aprendido en flujos que un equipo puede revisar y probar.</p>
        </div>
        <ol className="story-timeline">
          {projectStory.map(({ title, description, icon }) => (
            <li key={title}>
              <StageIcon name={icon} />
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="tinted">
        <div className="container section editorial-grid">
          <h2>Conoce lo que construimos</h2>
          <div className="prose">
            <p>En una demostración podemos recorrer el sistema contigo y conversar sobre las tareas que tu entidad quiere organizar mejor.</p>
            <DemoLink />
          </div>
        </div>
      </section>
    </>
  );
}

export function PartnersPage() {
  return (
    <>
      <PageHeading page="socios" label="Socios" title="SICAFIN en tu entidad"
        description="Tres escenarios ilustrativos para entender cómo podría incorporarse a una caja de ahorro o comunal." />
      <section className="container detail-section" aria-labelledby="escenarios">
        <h2 id="escenarios">Escenarios de uso</h2>
        <dl className="definition-list">
          {examples.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}
        </dl>
        <a className="text-link" href={pageHref('socios', 'producto', 'modalidades')}>Ver requisitos de instalación <span aria-hidden="true">→</span></a>
      </section>
    </>
  );
}
