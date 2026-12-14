import { DemoLink } from '../components/DemoLink';
import { PageHeading } from '../components/PageHeading';
import { StageIcon } from '../components/StageIcon';
import { examples, projectStory } from '../content';
import { pageHref } from '../routes';

export function AboutPage() {
  return (
    <>
      <PageHeading page="nosotros" label="Nosotros" title="Cómo nació SICAFIN"
        description="La idea nos acompaña desde el primer ciclo universitario. En las cajas de ahorro que empezamos a conocer, vimos lo difícil que podía ser llevar en orden las fichas de socios, los ahorros y las cuotas cuando cada registro iba por separado." />
      <section className="container section editorial-grid" aria-labelledby="origen">
        <div>
          <h2 id="origen">Del primer ciclo a la tesis</h2>
          <p>La primera pregunta era sencilla: ¿qué tendría que pasar para que la persona de ventanilla encuentre lo que necesita sin rehacer el trabajo de los demás?</p>
          <p>Nos tomó varios ciclos aprender a convertir esa pregunta en un sistema. Al diseñar cada módulo fuimos viendo cómo una operación pequeña, como el pago de una cuota, tiene que quedar clara también para crédito y contabilidad.</p>
        </div>
        <ol className="story-timeline">
          {projectStory.map(({ title, description, icon }, index) => (
            <li key={title}>
              <span className="icon-tile"><StageIcon name={icon} /></span>
              <div>
                <p className="eyebrow">Etapa 0{index + 1}</p>
                <h3>{title}</h3><p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="tinted" aria-labelledby="conoce">
        <div className="container section editorial-grid">
          <div>
            <h2 id="conoce">De la tesis al emprendimiento</h2>
            <p>Hoy queremos que el sistema se pruebe con las preguntas de un equipo real. En la demo puedes plantearnos cómo abren un turno, atienden a un socio o explican una diferencia de caja.</p>
          </div>
          <div className="action-panel"><DemoLink /></div>
        </div>
      </section>
    </>
  );
}

export function PartnersPage() {
  return (
    <>
      <PageHeading page="socios" label="Socios" title="SICAFIN en tu entidad"
        description="Una caja comunitaria puede necesitar ordenar sus registros de ahorro. Otra puede empezar por el seguimiento de créditos. Estos ejemplos ilustran dónde encaja SICAFIN en cada caso." />
      <section className="container section" aria-labelledby="escenarios">
        <div className="section-heading">
          <h2 id="escenarios">Tres escenarios de uso</h2>
          <p>Son ejemplos de operación, no nombres de clientes ni resultados de implementaciones.</p>
        </div>
        <div className="card-grid">
          {examples.map(({ title, description, icon }) => (
            <article className="surface-card" key={title}>
              <span className="icon-tile"><StageIcon name={icon} /></span>
              <h3>{title}</h3><p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="tinted" aria-labelledby="evaluar">
        <div className="container section editorial-grid">
          <div>
            <h2 id="evaluar">Empieza por una tarea de tu caja</h2>
            <p>Cuéntanos qué quieren revisar primero. Podemos mostrar cómo se registra un depósito, cómo se consulta una cuota pendiente o qué información necesita el equipo para cerrar el turno.</p>
          </div>
          <div className="action-panel prose">
            <DemoLink />
            <a className="text-link" href={pageHref('socios', 'producto', 'modalidades')}>Ver requisitos de instalación <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
