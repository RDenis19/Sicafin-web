# SICAFIN Web

Sitio comercial de SICAFIN con páginas de inicio, producto, socios, nosotros, novedades, estadísticas, marco regulatorio y contacto. Cada ruta tiene su propio HTML, generado con React durante la compilación.

## Desarrollo

Usa Node.js 22.13 o superior y pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Las vistas están en `src/pages` y la navegación común en `src/components`. Los datos comerciales y publicaciones se editan en `src/content.ts`. Asigna el correo comercial a `commercialEmail` para habilitar el enlace de solicitud de demo.

```sh
pnpm lint
pnpm build
pnpm preview
```

GitHub Actions publica `dist/` en [GitHub Pages](https://rdenis19.github.io/Sicafin-web/) al actualizar `main`. Para una publicación manual, usa un alojamiento estático con documentos `index.html` por directorio. El build genera los ocho documentos y sus recursos. React activa el menú y la galería en el navegador. Las páginas, sus enlaces y las publicaciones se pueden leer con JavaScript desactivado.

## Instalador de Windows

Las descargas de la web apuntan al instalador de 64 bits en [GitHub Releases](https://github.com/RDenis19/Sicafin-web/releases/tag/v1.0.0-rc.2). Para una nueva versión, publica el instalador en su release y actualiza `src/components/DownloadInstaller.tsx`.

## Recursos

- Logo y foto de Loja procedentes de SICAFIN Desktop.
- Capturas de Resumen, Ventanilla y Administración procedentes de la documentación de demostración de SICAFIN Desktop, con las entradas de origen `image28.png`, `image47.png` e `image31.png` en la versión revisada de la tesis.
- Manrope distribuida bajo SIL Open Font License. Licencia en `public/media/manrope-OFL.txt`.

[Guía de aplicaciones multipágina de Vite](https://vite.dev/guide/build.html#multi-page-app)
