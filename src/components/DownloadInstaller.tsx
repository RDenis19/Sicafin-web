const installerUrl =
  'https://github.com/RDenis19/Sicafin-web/releases/download/v1.0.0-rc.2/SICAFIN-Setup-1.0.0-rc.2-win-x64.exe';

export function DownloadInstaller() {
  return (
    <div className="prose">
      <a className="button" href={installerUrl}>
        Descargar para Windows <span aria-hidden="true">↓</span>
      </a>
      <p>Windows de 64 bits · Versión preliminar 1.0.0 RC 2 · 82 MB</p>
    </div>
  );
}
