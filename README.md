# SICAFIN Web

Sitio comercial de SICAFIN con páginas de inicio, producto, socios, nosotros, novedades, estadísticas, marco regulatorio y contacto. Cada ruta tiene su propio HTML, generado con React durante la compilación.

## Desarrollo

Usa Node.js 22.13 o superior y pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Las vistas están en `src/pages` y la navegación común en `src/components`. Los datos comerciales y publicaciones se editan en `src/content.ts`. El número de contacto y el destino de las solicitudes de demo se configuran en `src/content.ts`.

```sh
pnpm lint
pnpm build
pnpm preview
```

GitHub Actions publica `dist/` en [GitHub Pages](https://rdenis19.github.io/Sicafin-web/) al actualizar `main`. Para una publicación manual, usa un alojamiento estático con documentos `index.html` por directorio. El build genera los ocho documentos y sus recursos. React activa el manejo del teclado en el menú móvil. Las páginas, sus enlaces y las publicaciones se pueden leer con JavaScript desactivado.

## Instalador de Windows

Las descargas de la web apuntan al instalador de 64 bits en [GitHub Releases](https://github.com/RDenis19/Sicafin-web/releases/tag/v1.0.0-rc.2). Para una nueva versión, publica el instalador en su release y actualiza `src/components/DownloadInstaller.tsx`.

## Recursos

- Isotipo procedente de SICAFIN Desktop. El recorrido de ventanilla describe los pasos de apertura, atención, arqueo y cierre del manual de usuario actual.
- Manrope distribuida bajo SIL Open Font License. Licencia en `public/media/manrope-OFL.txt`.

[Guía de aplicaciones multipágina de Vite](https://vite.dev/guide/build.html#multi-page-app)
