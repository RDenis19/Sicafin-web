import { DownloadInstaller } from '../components/DownloadInstaller';
import { ProductPreview } from '../components/ProductPreview';
import { pageHref } from '../routes';

export function HomePage() {
  return (
    <>
      <section className="container home-hero" aria-labelledby="titulo">
        <div className="hero-copy">
          <h1 id="titulo">La caja, <span>al día.</span></h1>
          <p>SICAFIN reúne el trabajo de ventanilla, ahorro, crédito y contabilidad en un sistema para cajas y cooperativas ecuatorianas.</p>
          <div className="actions">
            <DownloadInstaller />
            <a className="text-link" href={pageHref('inicio', 'producto')}>Explorar el producto <span aria-hidden="true">↗</span></a>
            <a className="text-link" href={pageHref('inicio', 'nosotros')}>Cómo nació <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <ProductPreview page="inicio" />
      </section>

      <div className="operation-band">
        <div className="container operation-inner">
          <p><strong>Instalación local</strong><span>Trabaja sin conexión a internet.</span></p>
          <p><strong>Ventanilla conectada</strong><span>Opera desde puestos autorizados.</span></p>
          <a className="text-link" href={pageHref('inicio', 'producto', 'modalidades')}>Comparar modalidades <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <section className="container section editorial-grid" aria-labelledby="equipos">
        <div>
          <h2 id="equipos">De atender a un socio a cerrar el turno.</h2>
          <p>Consulta qué puede hacer cada equipo durante una jornada de trabajo.</p>
        </div>
        <div className="linked-list">
          <a href={pageHref('inicio', 'producto', 'modulos')}><span><strong>Qué puedes gestionar</strong><small>Socios, ahorros, créditos y cierre contable.</small></span><span aria-hidden="true">↗</span></a>
          <a href={pageHref('inicio', 'socios')}><span><strong>Cómo lo usaría tu entidad</strong><small>Casos ilustrativos de cajas y cooperativas.</small></span><span aria-hidden="true">↗</span></a>
          <a href={pageHref('inicio', 'novedades')}><span><strong>Novedades y recursos</strong><small>Comunicados y referencias del sector.</small></span><span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </>
  );
}
