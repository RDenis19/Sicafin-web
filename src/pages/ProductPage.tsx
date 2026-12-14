import { CashFlow } from '../components/CashFlow';
import { DemoLink } from '../components/DemoLink';
import { DownloadInstaller } from '../components/DownloadInstaller';
import { PageHeading } from '../components/PageHeading';
import { installation, modules } from '../content';

export function ProductPage() {
  return (
    <>
      <PageHeading page="producto" label="Producto" title="Cómo funciona SICAFIN"
        description="Cada perfil encuentra las herramientas que necesita. Ventanilla registra las operaciones del día, crédito sigue cada solicitud y contabilidad revisa los movimientos antes del cierre." />

      <section className="container detail-section editorial-grid" aria-labelledby="flujo-titulo">
        <div>
          <h2 id="flujo-titulo">De la apertura al cierre de caja</h2>
          <p>El turno identifica quién atiende y con cuánto efectivo empieza. Al final de la jornada, el arqueo permite comparar el conteo físico con el saldo esperado y adjuntar el acta antes de cerrar.</p>
          <div className="actions"><DemoLink /></div>
        </div>
        <CashFlow />
      </section>

      <section className="tinted" id="modulos" aria-labelledby="modulos-titulo">
        <div className="container section editorial-grid">
          <div>
            <h2 id="modulos-titulo">Módulos de SICAFIN</h2>
            <p>La misma operación se puede consultar desde las áreas que intervienen en su registro, autorización y revisión, según los permisos de cada perfil.</p>
          </div>
          <dl className="definition-list">
            {modules.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="container section editorial-grid" id="modalidades" aria-labelledby="requisitos-titulo">
        <div>
          <h2 id="requisitos-titulo">Qué necesitas para empezar</h2>
          <p>La instalación depende de la red y de los equipos de la entidad. En la demostración puedes revisar la conexión antes de planificar el uso operativo.</p>
        </div>
        <dl className="definition-list">
          {installation.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}
        </dl>
      </section>

      <section className="tinted" id="descarga" aria-labelledby="descarga-titulo">
        <div className="container section editorial-grid">
          <div>
            <h2 id="descarga-titulo">Instalador para Windows</h2>
            <p>La descarga corresponde a una versión preliminar. Para iniciar sesión necesitas una cuenta y comunicación con un servidor SICAFIN configurado.</p>
          </div>
          <DownloadInstaller />
        </div>
      </section>
    </>
  );
}
