import { CashFlow } from '../components/CashFlow';
import { DemoLink } from '../components/DemoLink';
import { DownloadInstaller } from '../components/DownloadInstaller';
import { ManualSection } from '../components/ManualSection';
import { StageIcon } from '../components/StageIcon';
import { pageHref } from '../routes';

const tasks = [
  { icon: 'people', title: 'Atiende a tus socios', description: 'Consulta sus fichas, registra depósitos o retiros y revisa sus cuentas antes de confirmar una operación.', fragment: 'modulos' },
  { icon: 'record', title: 'Da seguimiento a los créditos', description: 'Consulta qué solicitudes están pendientes, cuáles pasaron por el comité y qué cuotas toca cobrar.', fragment: 'modulos' },
  { icon: 'close', title: 'Revisa y cierra el turno', description: 'Compara el efectivo que contó tu equipo con el saldo esperado antes de pasar a contabilidad.', fragment: 'ventanilla' },
] as const;

export function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="titulo">
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="eyebrow">Software para cajas de ahorro y comunales</p>
            <h1 id="titulo">Socios, ahorros y créditos <span>en un solo sistema</span></h1>
            <p>Desde la primera atención en ventanilla hasta el cierre contable. SICAFIN reúne las tareas de tu caja en una aplicación para Windows.</p>
            <div className="actions">
              <DemoLink />
              <a className="text-link" href={pageHref('inicio', 'producto')}>Ver cómo funciona <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <CashFlow />
        </div>
      </section>

      <div className="operation-band">
        <div className="container operation-inner">
          <div className="operation-item"><StageIcon name="window" /><p><strong>Aplicación para Windows</strong><span>En los equipos de tu caja.</span></p></div>
          <div className="operation-item"><StageIcon name="server" /><p><strong>Servidor de la entidad</strong><span>Conecta los puestos por red local.</span></p></div>
          <a className="text-link" href={pageHref('inicio', 'producto', 'modalidades')}>Ver requisitos <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <section className="container section" aria-labelledby="equipos">
        <div className="section-heading">
          <h2 id="equipos">Así trabaja tu equipo con SICAFIN</h2>
          <p>Ventanilla, crédito y contabilidad consultan la información que les corresponde según sus permisos.</p>
        </div>
        <div className="card-grid">
          {tasks.map(({ icon, title, description, fragment }) => (
            <article className="surface-card" key={title}>
              <span className="icon-tile"><StageIcon name={icon} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <a className="text-link" href={pageHref('inicio', 'producto', fragment)}>Ver en el producto<span className="visually-hidden">: {title}</span> <span aria-hidden="true">→</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="tinted" aria-labelledby="probar">
        <div className="container section editorial-grid">
          <div>
            <h2 id="probar">Instala SICAFIN en Windows</h2>
            <p>Para entrar al sistema necesitas una cuenta activa y acceso a un servidor SICAFIN configurado. Si quieres conocerlo primero, solicita una demostración.</p>
          </div>
          <div className="action-panel">
            <DownloadInstaller />
          </div>
        </div>
      </section>

      <ManualSection page="inicio" />
    </>
  );
}
