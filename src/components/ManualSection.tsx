import { docHref, type PageId } from '../routes';
import { StageIcon } from './StageIcon';

const chapters = [
  {
    number: '01',
    title: 'Acceso, sesión y apariencia',
    detail: 'Inicio de sesión, comprobación de servidor, atajos de teclado, Asistente integrado y modo claro u oscuro.',
  },
  {
    number: '02',
    title: 'Configuración de la caja',
    detail: 'Institución, oficinas, cajas, roles, usuarios, productos de crédito y ahorro, parámetros y catálogos.',
  },
  {
    number: '03',
    title: 'Contabilidad, tesorería y riesgo',
    detail: 'Plan de cuentas, asientos, nómina, conciliación bancaria, calificación de cartera y cierres contables.',
  },
  {
    number: '04',
    title: 'Operación diaria y reportes',
    detail: 'Socios, ventanilla, ahorros, créditos, gobierno, cumplimiento, auditoría interna, reportes y glosario.',
  },
] as const;

export function ManualSection({ page, tinted = false }: { page: PageId; tinted?: boolean }) {
  const pdfUrl = docHref(page, 'Manual-de-Usuario-SICAFIN.pdf');
  const docxUrl = docHref(page, 'Manual-de-Usuario-SICAFIN.docx');

  const content = (
    <div className="container section manual-grid">
      <div className="manual-intro">
        <p className="eyebrow">Documentación oficial</p>
        <h2 id="manual-titulo">Manual de usuario de SICAFIN</h2>
        <p>
          Guía completa de operación paso a paso para todo el personal de la caja de ahorro: desde el primer acceso
          hasta el cierre contable, reportes y controles de seguridad.
        </p>

        <div className="manual-download-card">
          <div className="manual-download-head">
            <span className="icon-tile"><StageIcon name="book" /></span>
            <div>
              <h3>Guía completa del sistema</h3>
              <p className="manual-meta">Formato PDF · 47 páginas · 570 KB · Edición actualizada</p>
            </div>
          </div>

          <div className="actions manual-actions">
            <a className="button" href={pdfUrl} download="Manual-de-Usuario-SICAFIN.pdf">
              Descargar manual (PDF) <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href={pdfUrl} target="_blank" rel="noopener noreferrer">
              Abrir en el navegador <span aria-hidden="true">↗</span>
            </a>
          </div>

          <p className="manual-secondary">
            ¿Necesitas la versión editable para insertar capturas de tu institución?{' '}
            <a className="text-link" href={docxUrl} download="Manual-de-Usuario-SICAFIN.docx">
              Descargar en Word (.docx)
            </a>
          </p>
        </div>
      </div>

      <ol className="manual-chapters" aria-label="Contenido del manual de usuario">
        {chapters.map(({ number, title, detail }) => (
          <li key={number}>
            <span className="icon-tile" aria-hidden="true">{number}</span>
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );

  if (tinted) {
    return (
      <section className="tinted" id="manual" aria-labelledby="manual-titulo">
        {content}
      </section>
    );
  }

  return (
    <section id="manual" aria-labelledby="manual-titulo">
      {content}
    </section>
  );
}
