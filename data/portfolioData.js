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
    id: 'formateo-windows',
    name: 'Formateo e instalación de Windows',
    icon: 'RefreshCw',
    description:
      'Instalación limpia de Windows, formateo de disco y configuración inicial para dejar tu computadora como nueva.',
    benefit:
      'Equipo más rápido, libre de errores y listo para trabajar con los controladores actualizados.',
  },
  {
    id: 'optimizacion-pc',
    name: 'Optimización de PC y laptops',
    icon: 'Zap',
    description:
      'Limpieza de archivos temporales, desfragmentación, gestión de inicio y ajuste de rendimiento del sistema.',
    benefit:
      'Tu computadora recupera velocidad y responde más rápido en tareas diarias.',
  },
  {
    id: 'instalacion-programas',
    name: 'Instalación y configuración de programas',
    icon: 'Code2',
    description:
      'Instalación y configuración de software, aplicativos y herramientas según las necesidades de tu negocio o uso personal.',
    benefit:
      'Tus programas instalados correctamente y configurados para funcionar sin contratiempos.',
  },
  {
    id: 'impresoras-perifericos',
    name: 'Configuración de impresoras y periféricos',
    icon: 'Printer',
    description:
      'Instalación y configuración de impresoras, escáneres, teclados, ratones y otros dispositivos periféricos.',
    benefit:
      'Todos tus dispositivos conectados y listos para usarse de inmediato.',
  },
  {
    id: 'diagnostico-mantenimiento',
    name: 'Diagnóstico y mantenimiento informático',
    icon: 'Wrench',
    description:
      'Revisión completa de hardware y software, identificación de fallas y mantenimiento preventivo de equipos.',
    benefit:
      'Previene fallas futuras y alarga la vida útil de tus computadoras.',
  },
  {
    id: 'redes-basicas',
    name: 'Configuración básica de redes',
    icon: 'Wifi',
    description:
      'Configuración de redes locales, routers, compartición de archivos y conexión a internet para hogares y oficinas pequeñas.',
    benefit:
      'Conectividad estable y segura entre todos tus dispositivos.',
  },
];

// ───────────────────── Soluciones Digitales ─────────────────────

export const solucionesDigitalesServices = [
  {
    id: 'inventario',
    name: 'Sistema de control de inventario',
    icon: 'Box',
    description:
      'Herramienta para registrar productos, controlar existencias y consultar movimientos de inventario de forma sencilla.',
    benefit:
      'Tienes visibilidad total de tu stock y evitas pérdidas por descontrol de mercadería.',
  },
  {
    id: 'control-ventas',
    name: 'Registro y control de ventas',
    icon: 'ShoppingCart',
    description:
      'Solución para registrar operaciones de venta, consultar historial y mantener el control de los movimientos comerciales.',
    benefit:
      'Llevas un registro ordenado de cada venta y sabes cuánto vendes en tiempo real.',
  },
  {
    id: 'gestion-clientes',
    name: 'Gestión y seguimiento de clientes',
    icon: 'Users',
    description:
      'Organiza la información de tus clientes, registra interacciones y facilita el seguimiento comercial para fidelizarlos.',
    benefit:
      'Mejor relación con tus clientes y más oportunidades de venta de seguimiento.',
  },
  {
    id: 'automatizacion',
    name: 'Automatización de tareas',
    icon: 'Zap',
    description:
      'Digitalización y automatización de actividades repetitivas para reducir procesos manuales y ahorrar tiempo.',
    benefit:
      'Menos trabajo manual y más tiempo para enfocarte en hacer crecer tu negocio.',
  },
  {
    id: 'indicadores-reportes',
    name: 'Paneles de indicadores y reportes',
    icon: 'BarChart3',
    description:
      'Herramientas visuales para consultar información relevante del negocio mediante indicadores, estadísticas y reportes.',
    benefit:
      'Tomas decisiones basadas en datos claros y actualizados de tu negocio.',
  },
  {
    id: 'herramientas-personalizadas',
    name: 'Herramientas digitales personalizadas',
    icon: 'Sliders',
    description:
      'Desarrollo de pequeñas aplicaciones y herramientas adaptadas a las necesidades específicas de cada negocio.',
    benefit:
      'Una solución hecha a la medida de tu operación, sin funciones que no usarás.',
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