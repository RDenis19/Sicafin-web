import { DownloadInstaller } from '../components/DownloadInstaller';
import { PageHeading } from '../components/PageHeading';
import { ProductPreview } from '../components/ProductPreview';
import { modules, operatingModes } from '../content';
import { pageHref } from '../routes';

export function ProductPage() {
  return (
    <>
      <PageHeading page="producto" label="Producto" title="Así se trabaja con SICAFIN."
        description="Recorre la aplicación de escritorio y revisa qué herramientas están disponibles para tu entidad." />
      <section className="container product-gallery" aria-label="Galería del producto">
        <ProductPreview page="producto" interactive />
      </section>
      <section className="container section editorial-grid" id="modulos">
        <h2>Qué puedes gestionar</h2>
        <dl className="definition-list">
          {modules.map(({ title, description }) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}
        </dl>
      </section>
      <section className="container detail-section editorial-grid" id="descarga" aria-labelledby="descarga-titulo">
        <h2 id="descarga-titulo">Instala SICAFIN</h2>
        <div className="prose">
          <DownloadInstaller />
          <p>Abre el archivo descargado y sigue los pasos del instalador.</p>
        </div>
      </section>
      <section className="tinted" id="modalidades">
        <div className="container section">
          <h2>Dos formas de operar</h2>
          <div className="mode-grid">
            {operatingModes.map(({ title, description }) => (
              <article key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
          <a href={pageHref('producto', 'contacto')} className="text-link">Contacto comercial <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </>
  );
}
