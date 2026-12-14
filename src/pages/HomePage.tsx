import { CashFlow } from '../components/CashFlow';
import { DemoLink } from '../components/DemoLink';
import { DownloadInstaller } from '../components/DownloadInstaller';
import { pageHref } from '../routes';

export function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="titulo">
        <div className="container hero-layout">
          <div className="hero-copy">
            <h1 id="titulo">Software para cajas de ahorro y comunales</h1>
            <p>Registra socios, administra ahorros y créditos, y lleva el efectivo de ventanilla a contabilidad. SICAFIN reúne esas tareas en una aplicación de escritorio para equipos en Ecuador.</p>
            <div className="actions">
              <DemoLink />
              <a className="text-link" href={pageHref('inicio', 'producto')}>Explorar el producto <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <CashFlow />
        </div>
      </section>

      <div className="operation-band">
        <div className="container operation-inner">
          <p><strong>Aplicación para Windows</strong><span>El personal trabaja desde los equipos habilitados.</span></p>
          <p><strong>Servidor de la entidad</strong><span>Los puestos autorizados se conectan por red local.</span></p>
          <a className="text-link" href={pageHref('inicio', 'producto', 'modalidades')}>Ver requisitos <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <section className="container section editorial-grid" aria-labelledby="equipos">
        <div>
          <h2 id="equipos">Qué puede hacer tu equipo con SICAFIN</h2>
          <p>Consulta cómo se reparten las tareas entre ventanilla, crédito, contabilidad y administración.</p>
        </div>
        <div className="linked-list">
          <a href={pageHref('inicio', 'producto', 'modulos')}><span><strong>Revisar los módulos</strong><small>Desde el registro de un socio hasta el cierre contable.</small></span><span aria-hidden="true">↗</span></a>
          <a href={pageHref('inicio', 'socios')}><span><strong>Ver ejemplos de uso</strong><small>Distintas formas de organizar el trabajo según la entidad.</small></span><span aria-hidden="true">↗</span></a>
          <a href={pageHref('inicio', 'nosotros')}><span><strong>Conocer el origen del proyecto</strong><small>Del primer ciclo universitario a la tesis y el emprendimiento.</small></span><span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="tinted" aria-labelledby="probar">
        <div className="container section editorial-grid">
          <div>
            <h2 id="probar">Prueba SICAFIN en Windows</h2>
            <p>Descarga el instalador. Si estás evaluando el sistema para tu entidad, agenda una demostración para revisar cómo se prepara el entorno.</p>
          </div>
          <DownloadInstaller />
        </div>
      </section>
    </>
  );
}
