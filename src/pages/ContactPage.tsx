import { DemoLink } from '../components/DemoLink';
import { PageHeading } from '../components/PageHeading';
import { StageIcon } from '../components/StageIcon';
import { contactNumber } from '../content';

const demoSteps = [
  { title: 'Cuéntanos cómo trabaja tu caja', text: 'Indícanos el nombre de la entidad y qué tarea le interesa revisar a tu equipo.' },
  { title: 'Elige qué quieres ver', text: 'Podemos recorrer una jornada de ventanilla, revisar el seguimiento de un crédito o ver cómo se asignan los permisos.' },
  { title: 'Propón un horario', text: 'Dinos cuándo puede conectarse tu equipo para coordinar la demostración.' },
];

export function ContactPage() {
  return (
    <>
      <PageHeading page="contacto" label="Contacto" title="Ve SICAFIN en vivo"
        description="Coordina una demostración por WhatsApp y revisa con nosotros las tareas que más le interesan a tu equipo.">
        <div className="actions"><DemoLink /></div>
      </PageHeading>
      <section className="container section contact-layout" aria-labelledby="coordinar">
        <div>
          <div className="section-heading"><h2 id="coordinar">Cómo coordinamos la demo</h2></div>
          <ol className="numbered-list">
            {demoSteps.map(({ title, text }, index) => (
              <li key={title}><span className="icon-tile" aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>
            ))}
          </ol>
        </div>
        <aside className="contact-panel prose">
          <span className="icon-tile"><StageIcon name="message" /></span>
          <h2>Escríbenos por WhatsApp</h2>
          <p className="contact-number">{contactNumber}</p>
          <p>El enlace abre un mensaje preparado que puedes editar antes de enviar.</p>
          <DemoLink />
        </aside>
      </section>
    </>
  );
}
