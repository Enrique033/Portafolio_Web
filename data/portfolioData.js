/**
 * portfolioData.js — Configuración global de WENBYA:
 * paquetes, addons, planes de mantenimiento, comparativa, métricas y proyectos.
 */

// ───────────────────────── Marca y contacto ─────────────────────────

export const AGENCY_NAME = 'WENBYA';
export const AGENCY_TAGLINE = 'Diseño y desarrollo de páginas web';

// Nota: `data/portfolioData.js` se importa también desde componentes de cliente,
// por eso solo se leen variables NEXT_PUBLIC_* (se incrustan en el build).
// El servidor usa CONTACT_EMAIL / RESEND_API_KEY en app/api/contact/route.js.
export const WHATSAPP_PHONE = process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '966766495';
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'elvissebas39@gmail.com';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://wenbya.com';

/** Número en formato legible para Perú: +51 966 766 495 */
export const WHATSAPP_DISPLAY = '+51 966 766 495';

/** Normaliza el número a formato wa.me (solo dígitos, con código país 51). */
export function normalizeWhatsAppPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '966766495';
  // Si viene el celular local de 9 dígitos (ej. 923099781), se antepone el 51 de Perú.
  if (digits.length === 9) return '51' + digits;
  // Si viene con 00 o + antepuesto, se limpia.
  if (digits.startsWith('0051') && digits.length > 12) return digits.slice(2);
  return digits;
}

/** Formatea un número como moneda en soles peruanos. */
export const money = (value) =>
  'S/ ' + Number(value || 0).toLocaleString('es-PE', { maximumFractionDigits: 0 });

/** Helper oficial para armar un link de WhatsApp con mensaje prellenado. */
export function getWhatsAppLink(message) {
  return 'https://wa.me/' + normalizeWhatsAppPhone(WHATSAPP_PHONE) + '?text=' + encodeURIComponent(message);
}

/** Texto base para saber a qué número llamar si wa.me falla. */
export function getWhatsAppNumber() {
  return normalizeWhatsAppPhone(WHATSAPP_PHONE);
}

/** Mensaje detallado del botón flotante. */
export function getFloatingWhatsAppMessage() {
  return [
    'Hola, WENBYA 👋 Quiero información sobre sus servicios tecnológicos.',
    '',
    'Estoy interesado en: soporte informático, desarrollo web o soluciones digitales.',
    '',
    '¿Me pueden ayudar con una cotización? Gracias.',
  ].join('\n');
}

/** Arma el mensaje detallado de cotización usado por el formulario y el mailto. */
export function buildQuoteMessage({ name, email, phone, pkg, addonIds, message }) {
  const list = Array.isArray(addonIds) ? addonIds : [];
  const visible = pkg?.id ? getVisibleAddons(pkg.id) : addons;
  const selectedAddons = list
    .map((id) => visible.find((a) => a.id === id))
    .filter(Boolean);
  const addonsTotal = selectedAddons.reduce((acc, a) => acc + (a.price || 0), 0);
  const total = (pkg?.price || 0) + addonsTotal;
  const lines = [
    'Hola, WENBYA 👋 Quiero cotizar mi página web.',
    '',
    '— Datos de contacto —',
    `• Nombre: ${name || '—'}`,
    `• Correo: ${email || '—'}`,
    `• Teléfono / WhatsApp: ${phone || '—'}`,
    '',
    '— Paquete elegido —',
    `• ${pkg?.name || '—'}: desde ${money(pkg?.price || 0)}`,
  ];
  if (pkg?.delivery) lines.push(`• Tiempo de entrega: ${pkg.delivery}`);
  if (pkg?.demo?.label) lines.push(`• Demo de referencia: ${pkg.demo.label} (${pkg.demo.href})`);
  lines.push('');
  lines.push('— Extras seleccionados —');
  if (selectedAddons.length === 0) {
    lines.push('• Ninguno');
  } else {
    selectedAddons.forEach((a) => lines.push(`• ${a.name} (+${money(a.price)})`));
  }
  lines.push('');
  lines.push(`TOTAL ESTIMADO: ${money(total)}`);
  lines.push('');
  lines.push('— Detalle del proyecto —');
  lines.push(message?.trim() ? message.trim() : '—');
  lines.push('');
  lines.push('Quedo atento(a) a su respuesta. ¡Gracias!');
  return { text: lines.join('\n'), total };
}

// ─────────────────────────── Hero / métricas ───────────────────────────

export const heroMetrics = [
  { icon: 'Rocket', value: '100%', label: 'Diseño a tu medida' },
  { icon: 'Globe', value: '3', label: 'Demos reales publicadas' },
  { icon: 'MessageCircle', value: '<24h', label: 'Respuesta por WhatsApp' },
  { icon: 'LifeBuoy', value: '30 días', label: 'Soporte post-entrega' },
];

// ───────────────────────── Paquetes de diseño web ─────────────────────────

export const packages = [
  {
    id: 'informativa',
    name: 'Web Informativa',
    demo: { label: 'Estudio Morada', href: 'https://morada-estudio.vercel.app/' },
    price: 399,
    oldPrice: 1490,
    tag: 'Ideal para presentar tu negocio',
    delivery: '9 días',
    description:
      'Sitio de presentación de tu marca: quiénes somos, servicios, galería de trabajos y formulario de contacto. Demo real: Estudio Morada.',
    accent: 'indigo',
    features: [
      'Diseño premium a medida (1 a 3 secciones o páginas)',
      'Responsive: móvil, tablet y desktop',
      'Dominio + hosting por 1 año incluidos',
      'SEO inicial incluido (títulos, sitemap y velocidad)',
      'Redacción base incluida (copywriting esencial)',
      'Presentación, servicios y galería con tus fotos',
      'Reseñas de clientes y datos de ubicación',
      'Formulario de contacto + botón de WhatsApp',
      'Analytics y 30 días de soporte post-entrega',
    ],
  },
  {
    id: 'catalogo',
    name: 'Catálogo Digital',
    demo: { label: 'Lumbre', href: 'https://lumbre-catalogo.vercel.app/' },
    price: 599,
    oldPrice: 2890,
    tag: 'El más elegido',
    delivery: '15 a 20 días',
    description:
      'Vitrina de productos con filtros y cotización en lote por WhatsApp, ideal para negocios que venden por pedido. Demo real: Lumbre.',
    accent: 'violet',
    isPopular: true,
    features: [
      'Catálogo con filtros por categoría y precio',
      'Dominio + hosting por 1 año incluidos',
      'SEO inicial incluido (categorías y productos)',
      'Redacción base incluida (descripciones modelo)',
      'Ficha de producto con variantes y colores',
      'Cotización masiva (varios productos en un solo pedido)',
      'Pedido enviado directo a tu WhatsApp',
      'Pasarela Yape/tarjeta opcional como extra (+S/ 60)',
      'Buscador, secciones y contenido editable',
      'Capacitación y 60 días de soporte',
    ],
  },
  {
    id: 'tienda',
    name: 'Tienda Online',
    demo: { label: 'CUMBRE Tostaduría', href: 'https://cumbretostaduria.vercel.app/' },
    price: 799,
    oldPrice: 4990,
    tag: 'Vende 24/7',
    delivery: '30 a 45 días',
    description:
      'Tienda virtual completa para vender online: catálogo, carrito, cupones y checkout, con pedidos que llegan directos a tu WhatsApp. Demo real: CUMBRE Tostaduría.',
    accent: 'indigo',
    features: [
      'Catálogo de productos ilimitado',
      'Dominio + hosting por 1 año incluidos',
      'SEO inicial incluido (productos y checkout)',
      'Redacción base incluida (fichas y políticas)',
      'Carrito persistente + checkout completo',
      'Pasarela Yape/tarjeta incluida (sin costo extra)',
      'Cupones de descuento y cálculo de envíos',
      'Pedidos por WhatsApp + email',
      'Gestión de stock e inventario',
      'Panel de administración de pedidos',
      'Filtros, buscador y sección "Mi Cuenta"',
      'Capacitación y 90 días de soporte',
    ],
  },
];

// ─────────────────────────────── Addons ───────────────────────────────

export const addons = [
  { id: 'paginas-extra', name: 'Páginas o secciones extra (×3)', price: 59, desc: 'Amplía tu web con 3 secciones o 2 páginas internas con el mismo diseño premium.' },
  { id: 'reservas', name: 'Reservas / citas por WhatsApp', price: 49, desc: 'Calendario, horarios y confirmación automática por WhatsApp. Ideal servicios.' },
  { id: 'google-negocio', name: 'Google Business + reseñas', price: 25, desc: 'Perfil verificado, mapa, reseñas visibles y botones llamar / WhatsApp.' },
  { id: 'social-pixel', name: 'Instagram + TikTok + píxel', price: 29, desc: 'Feed integrado y píxel de Meta/TikTok para medir tus campañas.' },
  { id: 'branding', name: 'Logo express + identidad', price: 69, desc: 'Logotipo, paleta, tipografías y mini-manual de marca.' },
  { id: 'idioma-en', name: 'Versión en inglés', price: 89, desc: 'Duplicamos tu web en inglés con selector de idioma y SEO básico.' },
  { id: 'crm', name: 'CRM / formularios avanzados', price: 35, desc: 'Captura y organiza leads automáticamente.' },
  // Solo se cobra en Catálogo: en Tienda Online la pasarela ya viene incluida.
  { id: 'pagos', name: 'Pasarela de pagos (Yape / tarjeta)', price: 49, desc: 'Activa cobros online en tu catálogo. En Tienda Online ya viene incluida.', onlyFor: ['catalogo'] },
  { id: 'mant-3m', name: 'Mantenimiento ×3 meses (Básico)', price: 99, desc: '3 meses de updates, backups y soporte con precio de lanzamiento.' },
];

/** Extras visibles según el paquete (ej. pasarela solo en catálogo). */
export function getVisibleAddons(pkgId) {
  return addons.filter((a) => !a.onlyFor || a.onlyFor.includes(pkgId));
}

// ─────────────────────── Planes de mantenimiento ───────────────────────

export const maintenancePlans = [
  {
    name: 'Básico',
    price: 50,
    desc: 'Protección esencial para tu web',
    features: ['Backups semanales', 'Actualizaciones de seguridad', 'Monitoreo de uptime', 'Soporte por correo'],
  },
  {
    name: 'Pro',
    price: 100,
    desc: 'Mantenimiento proactivo trimestral',
    isPopular: true,
    features: ['Todo lo de Básico', 'Actualizaciones de contenido', 'Informes de tráfico/SEO', 'Soporte prioritario WhatsApp', 'Ajustes menores (hasta 2 h/mes)'],
  },
  {
    name: 'Premium',
    price: 150,
    desc: 'El sitio crece contigo',
    features: ['Todo lo de Pro', 'Optimización de conversión', 'Redacción + SEO mensual', 'Horas extra de desarrollo', 'Respuesta en menos de 2 h'],
  },
];

// ───────────────────── Matriz comparativa de características ─────────────────────

// Las 3 columnas son exactamente los 3 tipos de web que tenemos en demo real:
//   informativa → Estudio Morada · catalogo → Lumbre · tienda → CUMBRE Tostaduría.
// Se renderiza en components/home/ServicesPricing.jsx (#precios).

export const comparisonColumns = [
  {
    key: 'informativa',
    label: 'Informativa',
    demo: 'Morada Estudio',
    href: 'https://morada-estudio.vercel.app/',
    color: 'text-indigo-600',
  },
  {
    key: 'catalogo',
    label: 'Catálogo',
    demo: 'Lumbre',
    href: 'https://lumbre-catalogo.vercel.app/',
    color: 'text-violet-600',
  },
  {
    key: 'tienda',
    label: 'Tienda online',
    demo: 'CUMBRE',
    href: 'https://cumbretostaduria.vercel.app/',
    color: 'text-cyan-600',
  },
];

export const comparisonFeatures = [
  { feature: 'Demo real navegable en vivo', informativa: true, catalogo: true, tienda: true },
  { feature: 'Diseño responsive (móvil / tablet / desktop)', informativa: true, catalogo: true, tienda: true },
  { feature: 'Secciones de marca: inicio, servicios, contacto', informativa: true, catalogo: true, tienda: true },
  { feature: 'Galería de trabajos / portafolio', informativa: true, catalogo: false, tienda: false },
  { feature: 'Reseñas de clientes y ubicación', informativa: true, catalogo: true, tienda: true },
  { feature: 'Vitrina de productos con filtros y buscador', informativa: false, catalogo: true, tienda: true },
  { feature: 'Ficha de producto con variantes y colores', informativa: false, catalogo: true, tienda: true },
  { feature: 'Cotización / pedido por WhatsApp', informativa: true, catalogo: true, tienda: true },
  { feature: 'Cotización masiva (varios productos a la vez)', informativa: false, catalogo: true, tienda: false },
  { feature: 'Carrito persistente y checkout', informativa: false, catalogo: false, tienda: true },
  { feature: 'Cupones de descuento y cálculo de envíos', informativa: false, catalogo: false, tienda: true },
  { feature: 'Gestión de stock e inventario', informativa: false, catalogo: false, tienda: true },
  { feature: 'SEO técnico y velocidad optimizada', informativa: true, catalogo: true, tienda: true },
  { feature: 'Soporte post-entrega incluido', informativa: true, catalogo: true, tienda: true },
];

// ───────────────────── Proyectos destacados del portafolio ─────────────────────
// Aquí SOLO van las demos reales y en producción (status: 'online'):
//   1) Web informativa  → Morada Estudio
//   2) Catálogo digital → Lumbre
//   3) Tienda online    → CUMBRE Tostaduría
// `type`    es la etiqueta visible del tipo de web.
// `category` alimenta los filtros personalizados del showcase.
// Si algún día una demo deja de estar publicada, cambia su `status` a 'pronto'.

export const portfolioProjects = [
  {
    slug: 'informativa-morada',
    type: 'Web informativa',
    name: 'Estudio Morada',
    brand: 'Morada · Diseño de interiores',
    category: 'informativa',
    tagline: 'Fachada online del estudio con galería y contacto',
    description:
      'Sitio corporativo para un estudio de diseño de interiores: presentación, galería de proyectos reales, reseñas y formulario de captación directo.',
    href: 'https://morada-estudio.vercel.app/',
    status: 'online',
    accent: 'informativa',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
    bullets: ['Galería de proyectos reales', 'Reseñas de clientes', 'Contacto directo por formulario'],
  },
  {
    slug: 'catalogo-lumbre',
    type: 'Catálogo digital',
    name: 'Catálogo Lumbre',
    brand: 'Lumbre · Decoración & Hogar',
    category: 'catalogo',
    tagline: 'Vitrina interactiva con cotización masiva por WhatsApp',
    description:
      'Una vitrina premium para mostrar productos, con filtros avanzados y exportación de cotizaciones en lote. Perfecto para rubros que venden por pedido.',
    href: 'https://lumbre-catalogo.vercel.app/',
    status: 'online',
    accent: 'catalogo',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop',
    bullets: ['Filtros por categoría y precio', 'Cotización masiva por WhatsApp', 'Vista rápida con variantes y colores'],
  },
  {
    slug: 'tienda-cumbre',
    type: 'Tienda online',
    name: 'CUMBRE Tostaduría',
    brand: 'CUMBRE · Tostaduría de café',
    category: 'tienda',
    tagline: 'Checkout en vivo: carrito, cupones y envíos',
    description:
      'E-commerce real y en producción para una tostaduría de café de especialidad: catálogo, carrito persistente, cupones de descuento y pedidos que llegan directos por WhatsApp.',
    href: 'https://cumbretostaduria.vercel.app/',
    status: 'online',
    accent: 'tienda',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1200&auto=format&fit=crop',
    bullets: ['Carrito persistente y checkout completo', 'Cupones de descuento reales', 'Pedidos que llegan a WhatsApp'],
  },
];

// ────────────────────────────────────────────────────────────────────────────────
// Alias de compatibilidad: las secciones extra usan el mismo catálogo real
// (sin proyectos duplicados ni inventados).
// ────────────────────────────────────────────────────────────────────────────────
export const portfolioProjectsExtended = portfolioProjects;

// ───────────────────── Servicios de Soporte TI ─────────────────────

export const soporteTIServices = [
  {
    id: 'controladores',
    name: 'Instalación de controladores',
    icon: 'Cpu',
    price: 40,
    priceLabel: 'S/40',
    description:
      'Asistencia para instalar, actualizar y configurar los controladores necesarios para el correcto funcionamiento de los dispositivos de tu equipo.',
    benefit:
      'Audio, video, red Wi-Fi, impresoras y otros dispositivos funcionando correctamente.',
    details: [
      'Controladores de audio',
      'Controladores de video',
      'Controladores de red y Wi-Fi',
      'Controladores de impresoras',
      'Otros dispositivos compatibles',
    ],
    note: 'Soluciona problemas de dispositivos no reconocidos o que no funcionan.',
  },
  {
    id: 'microsoft-365',
    name: 'Instalación de Microsoft 365',
    icon: 'Code2',
    price: 50,
    priceLabel: 'S/50',
    description:
      'Instalación y configuración de las aplicaciones de Microsoft 365 utilizando tu cuenta y licencia legítima.',
    benefit:
      'Word, Excel y PowerPoint instalados y activados para trabajar sin contratiempos.',
    details: [
      'Descarga desde fuentes oficiales',
      'Instalación de las aplicaciones correspondientes',
      'Inicio de sesión con tu cuenta',
      'Comprobación de activación de la licencia',
      'Verificación de Word, Excel y PowerPoint',
    ],
    note: 'La licencia o suscripción de Microsoft 365 no está incluida. El cliente debe disponer de una licencia válida.',
  },
  {
    id: 'activacion-windows',
    name: 'Activación de Windows',
    icon: 'Zap',
    price: 45,
    priceLabel: 'S/45',
    description:
      'Diagnóstico del estado de activación de Windows y asistencia para completar la activación con una licencia válida.',
    benefit:
      'Windows activado correctamente, sin advertencias y con todas las funciones disponibles.',
    details: [
      'Revisión del estado de activación',
      'Identificación de posibles inconvenientes',
      'Verificación de edición de Windows',
      'Asistencia con la activación mediante licencia legítima',
    ],
    note: 'No se ofrecen activadores ilegales, claves no autorizadas ni métodos para eludir licencias.',
  },
  {
    id: 'asistencia-remota',
    name: 'Asistencia remota para software',
    icon: 'Settings2',
    price: null,
    priceLabel: 'Cotización previa',
    description:
      'Orientación y asistencia remota para resolver problemas de software en Windows: instalación de programas, errores de configuración y aplicaciones que no funcionan correctamente.',
    benefit:
      'Recibe ayuda sin salir de casa ni llevar tu equipo a ningún lado.',
    details: [
      'Problemas al instalar o ejecutar programas',
      'Errores de configuración de software',
      'Aplicaciones que no funcionan correctamente',
      'Problemas generales de software en Windows',
      'Configuración básica de aplicaciones',
    ],
    note: 'Si el trabajo requiere tiempo adicional, se evalúa y cotiza previamente.',
  },
];

// ───────────────────── Soluciones Tecnológicas ─────────────────────

export const solucionesDigitalesServices = [
  {
    id: 'excel-sheets',
    name: 'Excel y Google Sheets',
    icon: 'BarChart3',
    priceLabel: 'Cotización personalizada',
    description:
      'Organiza y automatiza actividades de tu negocio sin necesidad de desarrollar un sistema web completo.',
    benefit:
      'Plantillas, control de inventario, ventas, gastos y reportes adaptados a tu forma de trabajar.',
    category: 'excel-sheets',
    details: [
      'Plantillas personalizadas',
      'Control de ingresos y gastos',
      'Registro de ventas y pedidos',
      'Control de inventarios',
      'Registro y seguimiento de clientes',
      'Calculadoras de precios, costos y ganancias',
      'Reportes y dashboards',
      'Automatización con fórmulas, validaciones y herramientas compatibles',
      'Macros o Google Apps Script según requerimientos',
    ],
    examples: [
      'Tienda que controla productos y existencias',
      'Emprendedor que conoce sus ingresos y gastos',
      'Negocio que registra pedidos y clientes',
      'Persona que genera reportes automáticamente',
    ],
    note:
      'No son sistemas multiusuario robustos: son archivos convencionales de Excel o Sheets.',
  },
  {
    id: 'aplicaciones-web',
    name: 'Aplicaciones web con interfaz',
    icon: 'Globe',
    priceLabel: 'Cotización personalizada',
    description:
      'Accede a tus herramientas desde un navegador y administra la información de tu negocio de forma más organizada.',
    benefit:
      'Información centralizada, interfaz adaptada a tu negocio y menos dependencia de registros manuales.',
    category: 'aplicaciones-web',
    details: [
      'Registro y seguimiento de clientes',
      'Gestión de pedidos',
      'Control básico de ventas',
      'Registro de productos',
      'Herramientas de inventario',
      'Generadores de cotizaciones',
      'Agendas y reservas sencillas',
      'Paneles administrativos',
      'Formularios digitales',
    ],
    examples: [
      'Tienda: registrar productos, consultar existencias, controlar entradas y salidas',
      'Emprendimiento: registrar pedidos, actualizar estado y consultar historial de clientes',
      'Profesional independiente: registrar clientes, organizar citas y hacer seguimiento de servicios',
      'Pequeño negocio: panel para consultar ventas, movimientos y reportes básicos',
    ],
    note:
      'Acceso desde navegador, interfaz adaptada y posibilidad de ampliar funcionalidades según el proyecto.',
  },
  {
    id: 'sistemas-personalizados',
    name: 'Sistemas web personalizados y automatización',
    icon: 'Sliders',
    priceLabel: 'Cotización personalizada',
    description:
      'Soluciones para proyectos que requieren varias funcionalidades, procesos conectados o automatizaciones específicas.',
    benefit:
      'Procesos conectados, menos trabajo manual y flujos de información optimizados.',
    category: 'sistemas-personalizados',
    details: [
      'Sistemas de gestión personalizados',
      'Integración de diferentes módulos',
      'Paneles administrativos',
      'Automatización de procesos repetitivos',
      'Generación automática de documentos y reportes',
      'Formularios conectados a bases de datos',
      'Integración de herramientas mediante servicios y APIs compatibles',
      'Sistemas de seguimiento y control de actividades',
    ],
    examples: [
      'Sistema que registra clientes, ventas y pedidos desde un mismo panel',
      'Herramienta que genera cotizaciones y documentos automáticamente',
      'Sistema de gestión de servicios que registra solicitudes, estados y clientes',
      'Automatizaciones que reducen el trabajo manual y mejoran el flujo de información',
    ],
    note:
      'No se ofrecen ERP empresariales, contabilidad tributaria, facturación electrónica SUNAT, pasarelas de pago, integraciones bancarias ni desarrollos de alta complejidad como servicios estándar.',
  },
];

// ───────────────────── Proceso de trabajo (sección extra) ─────────────────────

export const processSteps = [
  {
    icon: 'Search',
    step: '01',
    title: 'Descubrimiento',
    desc: 'Entrevista estratégica para entender tu negocio, audiencia y objetivos de conversión.',
  },
  {
    icon: 'PenTool',
    step: '02',
    title: 'Diseño',
    desc: 'Wireframes y mockups premium. Iteramos contigo hasta el pixel perfecto.',
  },
  {
    icon: 'Code2',
    step: '03',
    title: 'Desarrollo',
    desc: 'Programación responsive, rápida y con SEO técnico desde el primer despliegue.',
  },
  {
    icon: 'Rocket',
    step: '04',
    title: 'Lanzamiento',
    desc: 'Publicación, capacitación y soporte post-entrega para crecer sin límites.',
  },
];

// ───────────── Testimonios (sección desactivada por ahora) ─────────────

export const agencyTestimonials = [
  {
    quote:
      'Publicamos nuestro estudio online en una semana: galería de proyectos, reseñas y formulario de contacto. Ahora nos llegan consultas todos los días.',
    name: 'Paloma Rivera',
    role: 'Directora · Morada Estudio (web informativa)',
  },
  {
    quote:
      'El catálogo digital cambió nuestra forma de vender: el cliente arma su pedido y nos llega la cotización completa por WhatsApp en segundos.',
    name: 'Rodrigo Salcedo',
    role: 'Propietario · Lumbre Decoración (catálogo digital)',
  },
  {
    quote:
      'La tienda online ya es nuestro canal de ventas principal: carrito, cupones y pedidos que llegan directo al WhatsApp del equipo.',
    name: 'Camila Torres',
    role: 'Fundadora · CUMBRE Tostaduría (tienda online)',
  },
];