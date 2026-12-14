import { CashFlow } from '../components/CashFlow';
import { DemoLink } from '../components/DemoLink';
import { DownloadInstaller } from '../components/DownloadInstaller';
import { ManualSection } from '../components/ManualSection';
import { PageHeading } from '../components/PageHeading';
import { StageIcon } from '../components/StageIcon';
import { installation, modules } from '../content';

const sections = [
  { id: 'ventanilla', label: 'Ventanilla' },
  { id: 'modulos', label: 'Módulos' },
  { id: 'modalidades', label: 'Instalación' },
  { id: 'manual', label: 'Manual de usuario' },
  { id: 'descarga', label: 'Descarga' },
];

export function ProductPage() {
  return (
    <>
      <PageHeading page="producto" label="Producto" title="Cómo funciona SICAFIN"
        description="Ventanilla registra las operaciones del día, crédito sigue cada solicitud y contabilidad revisa los movimientos antes del cierre. Cada persona trabaja con los permisos de su perfil." />
      <nav className="page-index" aria-label="En esta página">
        <div className="container">
          {sections.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
      </nav>

      <section className="container section editorial-grid" id="ventanilla" aria-labelledby="flujo-titulo">
        <div>
          <h2 id="flujo-titulo">De la apertura al cierre de caja</h2>
          <p>El turno deja constancia de quién atiende y con cuánto efectivo empieza. Al final, el arqueo permite comparar el conteo por denominación con el saldo esperado y adjuntar el acta.</p>
          <div className="actions"><DemoLink /></div>
        </div>
        <CashFlow />
      </section>

      <section className="tinted" id="modulos" aria-labelledby="modulos-titulo">
        <div className="container section">
          <div className="section-heading">
            <h2 id="modulos-titulo">Módulos de SICAFIN</h2>
            <p>Del registro de un socio a la preparación de un reporte, estas son las herramientas que usa tu equipo.</p>
          </div>
          <div className="card-grid">
            {modules.map(({ title, description, icon }) => (
              <article className="surface-card" key={title}>
                <span className="icon-tile"><StageIcon name={icon} /></span>
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container section editorial-grid" id="modalidades" aria-labelledby="requisitos-titulo">
        <div>
          <h2 id="requisitos-titulo">Qué necesitas para empezar</h2>
          <p>El programa se instala en Windows. Antes de habilitar los puestos, revisa con tu equipo cómo se conectarán al servidor de la entidad.</p>
        </div>
        <ol className="numbered-list">
          {installation.map(({ title, description }, index) => (
            <li key={title}>
              <span className="icon-tile" aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <ManualSection page="producto" tinted />

      <section className="container section editorial-grid" id="descarga" aria-labelledby="descarga-titulo">
        <div>
          <h2 id="descarga-titulo">Instalador para Windows</h2>
          <p>La descarga es una versión preliminar. Para probarla necesitas una cuenta activa y acceso a un servidor SICAFIN configurado.</p>
        </div>
        <div className="action-panel"><DownloadInstaller /></div>
      </section>
    </>
  );
}
