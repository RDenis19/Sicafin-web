export const whatsappNumber = '593980520307';
export const contactNumber = '098 052 0307';

export const navigation = [
  { id: 'producto', label: 'Producto' },
  { id: 'socios', label: 'Socios' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'novedades', label: 'Novedades' },
  { id: 'contacto', label: 'Contacto' },
] as const;

export const cashFlow = [
  { icon: 'cash', title: 'Abrir el turno', description: 'Selecciona tu caja y declara el efectivo con el que empieza la atención.' },
  { icon: 'record', title: 'Registrar la atención', description: 'Consulta al socio y registra depósitos, retiros o cobros según tu perfil.' },
  { icon: 'close', title: 'Cuadrar y cerrar', description: 'Cuenta por denominación, compara los saldos y adjunta el acta de arqueo.' },
] as const;

export const modules = [
  { icon: 'people' as const, title: 'Socios y personas', description: 'Registra fichas, contactos y consentimientos. Consulta la información del socio antes de abrirle una cuenta o atender una solicitud.' },
  { icon: 'cash' as const, title: 'Ahorros', description: 'Abre cuentas según el producto configurado. Registra depósitos, retiros y transferencias, y consulta el saldo antes de aplicar un movimiento.' },
  { icon: 'record' as const, title: 'Créditos y cobranza', description: 'Registra solicitudes, garantías y garantes. Sigue la decisión del comité, el desembolso y la gestión de cuotas o atrasos.' },
  { icon: 'window' as const, title: 'Caja y bóveda', description: 'Gestiona turnos, cobros y movimientos con bóveda. El arqueo compara el efectivo contado con el saldo esperado del turno.' },
  { icon: 'close' as const, title: 'Contabilidad y tesorería', description: 'Revisa asientos y auxiliares, concilia movimientos bancarios y prepara cierres y estados financieros.' },
  { icon: 'chart' as const, title: 'Reportes y auditoría', description: 'Consulta la bitácora, genera reportes y prepara archivos para su revisión. Los perfiles de acceso determinan qué puede consultar o registrar cada usuario.' },
];

export const installation = [
  { title: 'Puestos Windows', description: 'Instala la aplicación en los equipos que usarán los perfiles autorizados de tu entidad.' },
  { title: 'Servidor y red local', description: 'Los puestos se comunican con el servidor SICAFIN de tu entidad por una conexión segura. Una red local configurada permite conectarlos entre sí.' },
  { title: 'Cuenta activa', description: 'Cada persona inicia sesión con el perfil que le corresponde. Los permisos definen qué operaciones puede registrar, revisar o autorizar.' },
];

export const projectStory = [
  { icon: 'discover', title: 'Una pregunta desde el primer ciclo', description: 'Al conocer el trabajo de las cajas de ahorro, nos preguntamos qué herramienta podría ayudarles a llevar un registro claro de socios, ahorros y créditos durante la atención diaria.' },
  { icon: 'build', title: 'Lo que aprendimos tomó forma', description: 'Fuimos puliendo nuestras habilidades de análisis, diseño y desarrollo a lo largo de la carrera. Probamos ideas, corregimos lo que no funcionaba y fuimos conectando el trabajo de ventanilla con el de contabilidad.' },
  { icon: 'launch', title: 'Una tesis y un proyecto para emprender', description: 'El problema que nos acompañó desde el primer ciclo se convirtió en nuestra tesis y en la base de SICAFIN como emprendimiento. Hoy podemos mostrar el sistema en una demo y conversar con cada entidad sobre su forma de trabajar.' },
] as const;

export const examples = [
  { icon: 'people' as const, title: 'Caja de ahorro comunitaria', description: 'Consulta la ficha del socio antes de registrar un depósito o un retiro. Al final del turno, revisa el efectivo con el arqueo.' },
  { icon: 'record' as const, title: 'Caja de ahorro institucional', description: 'Ubica en qué etapa está cada solicitud de crédito y consulta qué cuotas están pendientes antes de atender al socio.' },
  { icon: 'server' as const, title: 'Entidad con varios puestos autorizados', description: 'Conecta los puestos de la oficina al servidor. Ventanilla registra los cobros y el personal autorizado revisa el cuadre del turno.' },
];

export const seps = {
  constitution: 'https://www.seps.gob.ec/catalogo-de-servicios/esfps/constitucion-de-cajas-comunales-y-cajas-de-ahorro/',
  register: 'https://www.seps.gob.ec/catastro-de-entidades-del-sector-financiero-popular-y-solidario/',
  statistics: 'https://estadisticas.seps.gob.ec/index.php/estadisticas-sfps/',
};

export const sectorFigures = [
  { name: 'Cuentas de depósitos', value: '55,79 %', label: 'de la población adulta tiene al menos una cuenta de depósitos en el sector.' },
  { name: 'Crédito vigente', value: '13,19 %', label: 'de la población adulta tiene al menos un crédito vigente en el sector.' },
  { name: 'Puntos de atención', value: '99,4 %', label: 'de la población vive en un cantón con al menos un punto de atención del sector.' },
];

export const news = [
  {
    title: 'Qué revisar antes de cerrar el turno',
    category: 'Ventanilla',
    summary: 'El cierre empieza por saber cuánto dinero se recibió, cuánto salió y cuánto efectivo hay en caja.',
    body: 'Cuenta billetes y monedas por denominación y compara el resultado con el saldo esperado. Si hay una diferencia, revisa los movimientos del turno antes de adjuntar el acta de arqueo y cerrar.',
    link: { page: 'producto', fragment: 'ventanilla', label: 'Ver el flujo de ventanilla' },
  },
  {
    title: 'Qué necesita una caja para instalar SICAFIN',
    category: 'Guía',
    summary: 'Conoce qué equipos, conexión y cuentas necesita el personal para empezar.',
    body: 'La aplicación de escritorio se instala en los equipos autorizados. Cada puesto se conecta al servidor configurado para la entidad y cada usuario inicia sesión con su cuenta. En la demostración puedes revisar qué hace falta para preparar ese entorno.',
    link: { page: 'producto', fragment: 'modalidades', label: 'Ver requisitos de instalación' },
  },
  {
    title: 'Dónde consultar las referencias de la SEPS para cajas de ahorro',
    category: 'Recurso',
    summary: 'El catálogo de servicios y el catastro oficial reúnen trámites, normas y datos de entidades.',
    body: 'El catálogo de la SEPS publica los requisitos para constituir cajas comunales y cajas de ahorro. En el catastro puedes consultar el estado de las entidades bajo supervisión.',
    link: { page: 'normativa', fragment: undefined, label: 'Ver referencias oficiales' },
  },
] as const;
