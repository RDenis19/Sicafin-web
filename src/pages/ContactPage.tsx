import { PageHeading } from '../components/PageHeading';
import { commercialEmail } from '../content';
import { pageHref } from '../routes';

export function ContactPage() {
  const demoHref = commercialEmail
    ? `mailto:${commercialEmail}?subject=${encodeURIComponent('Solicitud de demo de SICAFIN')}`
    : null;

  return (
    <>
      <PageHeading page="contacto" label="Contacto" title="Contacto comercial."
        description="Información para conversar sobre la operación de tu caja o cooperativa y conocer el sistema." />
      <section className="tinted">
        <div className="container section editorial-grid">
          <h2>Demostraciones de SICAFIN</h2>
          <div className="prose">
            {demoHref ? (
              <>
                <p>Cuéntanos qué módulos te interesan y cómo trabajan tus equipos de caja y contabilidad.</p>
                <a className="button" href={demoHref}>Solicitar una demo por correo <span aria-hidden="true">↗</span></a>
              </>
            ) : (
              <>
                <p>El correo para consultas y demostraciones se publicará aquí cuando esté disponible.</p>
                <a className="text-link" href={pageHref('contacto', 'producto')}>Mientras tanto, explora el producto <span aria-hidden="true">→</span></a>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
