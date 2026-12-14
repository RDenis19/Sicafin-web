import { useState } from 'react';
import { mediaHref, type PageId } from '../routes';

const views = [
  {
    label: 'Resumen', file: 'resumen.jpg', width: 1162, height: 613,
    description: 'Revisa el estado del turno, la actividad de socios y la cartera en mora desde el inicio.',
    alt: 'Pantalla de inicio de SICAFIN con indicadores y estado del turno',
  },
  {
    label: 'Ventanilla', file: 'ventanilla.jpg', width: 1917, height: 1015,
    description: 'Realiza el conteo por denominación y compara los importes antes de confirmar el cierre.',
    alt: 'Pantalla de conteo y cierre de caja de SICAFIN, con columnas para billetes y monedas',
  },
  {
    label: 'Administración', file: 'administracion.jpg', width: 1917, height: 1017,
    description: 'Accede a roles, permisos, formas de pago, catálogos y otros ajustes operativos.',
    alt: 'Menú de administración de SICAFIN con opciones de permisos y configuración',
  },
] as const;

export function ProductPreview({ page, interactive = false }: { page: PageId; interactive?: boolean }) {
  const [selected, setSelected] = useState(0);
  const view = views[selected];

  return (
    <div className={interactive ? 'preview preview-interactive' : 'preview'}>
      {interactive && <div className="preview-controls" role="group" aria-label="Pantallas de SICAFIN">
        {views.map(({ label }, index) => (
          <button type="button" key={label} aria-pressed={index === selected} onClick={() => setSelected(index)}>{label}</button>
        ))}
      </div>}
      <figure className="preview-figure">
        <div className="preview-stage">
          <img key={view.file} src={mediaHref(page, view.file)} alt={view.alt} width={view.width} height={view.height}
            fetchPriority={interactive ? 'auto' : 'high'} />
        </div>
        <figcaption>
          <strong>{view.label} de SICAFIN</strong>
          <span>Captura de demostración</span>
        </figcaption>
      </figure>
      {interactive && <p className="preview-description" aria-live="polite">{view.description}</p>}
    </div>
  );
}
