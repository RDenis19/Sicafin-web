export const commercialEmail = '';

export const navigation = [
  { id: 'producto', label: 'Producto' },
  { id: 'socios', label: 'Socios' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'novedades', label: 'Novedades' },
  { id: 'contacto', label: 'Contacto' },
] as const;

export const modules = [
  { title: 'Socios', description: 'Organiza el padrón, las fichas y el historial de cada socio.' },
  { title: 'Ahorros y aportes', description: 'Gestiona cuentas, depósitos, retiros y certificados de aportación.' },
  { title: 'Créditos', description: 'Sigue solicitudes, aprobaciones, cuotas y pagos.' },
  { title: 'Caja y ventanilla', description: 'Registra movimientos y realiza aperturas, cierres y arqueos de turno.' },
  { title: 'Contabilidad', description: 'Consulta el plan de cuentas, los asientos y los cierres contables.' },
  { title: 'Reportes', description: 'Consulta y exporta reportes de la operación.' },
];

export const operatingModes = [
  {
    title: 'Instalación local',
    description: 'La aplicación de escritorio guarda los datos en una base cifrada en el equipo y permite operar sin conexión a internet.',
  },
  {
    title: 'Ventanilla conectada',
    description: 'Los puestos autorizados se conectan al servidor de la entidad por HTTPS para abrir turnos, registrar movimientos manuales y confirmar arqueos.',
  },
];

export const examples = [
  { title: 'Caja de ahorro comunitaria', description: 'Organiza el padrón de socios y registra depósitos, retiros y cierres desde una instalación local.' },
  { title: 'Caja de ahorro institucional', description: 'Da seguimiento a solicitudes, cuotas y pagos de crédito de sus socios.' },
  { title: 'Cooperativa con varias ventanillas', description: 'Conecta puestos autorizados para gestionar turnos, movimientos manuales y arqueos.' },
];

export const seps = {
  constitution: 'https://www.seps.gob.ec/catalogo-de-servicios/esfps/constitucion-de-cajas-comunales-y-cajas-de-ahorro/',
  register: 'https://www.seps.gob.ec/catastro-de-entidades-del-sector-financiero-popular-y-solidario/',
  statistics: 'https://estadisticas.seps.gob.ec/index.php/estadisticas-sfps/',
};

export const sectorFigures = [
  { value: '55,79 %', label: 'de la población adulta tiene al menos una cuenta de depósitos en el sector.' },
  { value: '13,19 %', label: 'de la población adulta tiene al menos un crédito vigente en el sector.' },
  { value: '99,4 %', label: 'de la población vive en un cantón con al menos un punto de atención del sector.' },
];

export const news = [
  {
    title: 'SICAFIN en instalación local y ventanilla conectada',
    category: 'Comunicado',
    summary: 'Conoce qué requiere cada modalidad y qué operaciones admite la ventanilla conectada.',
    body: 'En la instalación local, SICAFIN funciona con una base cifrada en el equipo. La modalidad conectada permite a los puestos autorizados usar el servidor de la entidad para abrir turnos, registrar movimientos manuales de efectivo y confirmar arqueos.',
    link: { page: 'producto', fragment: 'modalidades', label: 'Comparar modalidades' },
  },
  {
    title: 'Dónde consultar las referencias de la SEPS para cajas de ahorro',
    category: 'Recurso',
    summary: 'El catálogo de servicios y el catastro oficial reúnen trámites, normas y datos de entidades.',
    body: 'El catálogo de la SEPS publica los requisitos para constituir cajas comunales y cajas de ahorro. En el catastro puedes consultar el estado de las entidades bajo supervisión.',
    link: { page: 'normativa', fragment: undefined, label: 'Ver referencias oficiales' },
  },
] as const;
