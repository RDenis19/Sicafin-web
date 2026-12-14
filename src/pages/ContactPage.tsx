import { DemoLink } from '../components/DemoLink';
import { PageHeading } from '../components/PageHeading';
import { contactNumber } from '../content';

export function ContactPage() {
  return (
    <>
      <PageHeading page="contacto" label="Contacto" title="Ve SICAFIN en vivo"
        description="Escríbenos por WhatsApp para coordinar una demostración y revisar los procesos que más le interesan a tu equipo." />
      <section className="tinted">
        <div className="container section editorial-grid">
          <h2>Cómo solicitar la demostración</h2>
          <div className="prose">
            <p>Cuéntanos el nombre de tu entidad, qué te gustaría ver y cuándo podría acompañarte tu equipo. Podemos dedicar la sesión a una jornada de ventanilla, al seguimiento de créditos o a la configuración de perfiles.</p>
            <DemoLink />
            <p>WhatsApp {contactNumber}</p>
          </div>
        </div>
      </section>
    </>
  );
}
