export const PROJECT_CATEGORIES = [
  'Todos',
  'POS & ERP',
  'SaaS E-Commerce',
  'Portales B2B & CRM',
  'IA & Mobile',
];

export const PROJECTS_DATA = [
  {
    id: 'caja4u-pos-erp',
    featuredWide: true,
    productLogo: '/projects/caja4u-mark.webp',
    filterCategory: 'POS & ERP',
    categoryLabel: 'Producto Propio SaaS / On-Premise · Desktop & Mobile ERP',
    statusBadge: 'v2.2.7 · En Producción',
    previewTheme: 'pos',
    previewImage: '/projects/caja4u-ui.webp',
    previewAlt: 'Captura real de Caja4U POS & ERP — Interfaz de escritorio Windows y módulos activos',
    windowTitle: 'Caja4U Desktop · Facturación ARCA + Multi-Caja LAN',
    gallery: [
      {
        group: 'App Desktop',
        label: 'Suscripción & +16 Módulos',
        src: '/projects/caja4u-ui.webp',
        caption: 'Caja4U Desktop — Panel de Licencia Premium y +16 módulos operativos',
      },
      {
        group: 'App Desktop',
        label: 'Finanzas & Historial de Caja',
        src: '/projects/caja4u-finanzas.webp',
        caption: 'Caja4U Desktop — Control en tiempo real de ingresos, egresos, balance por turno y exportación a Excel',
      },
      {
        group: 'Identidad',
        label: 'Animación Oficial Caja4U',
        src: '/projects/caja4u-logo.webp',
        videoSrc: '/projects/caja4u-anim.mp4',
        caption: 'Identidad animada oficial de Caja4U — Punto de Venta by Dev4U',
      },
    ],
    videos: [
      {
        id: 'PqB5-Y5GFfo',
        tabLabel: 'Facturación ARCA & Libro IVA (8:53)',
        title: 'Caja4U: Todo lo nuevo (Facturación ARCA, Libro IVA y más)',
        watchUrl: 'https://www.youtube.com/watch?v=PqB5-Y5GFfo',
        embedUrl: 'https://www.youtube.com/embed/PqB5-Y5GFfo',
      },
      {
        id: 'Y3qkJF5kgls',
        tabLabel: 'Presentación Comercial POS (1:53)',
        title: 'Caja4U | Sistema Punto de Venta (POS) Ágil y Seguro — by Dev4U',
        watchUrl: 'https://www.youtube.com/watch?v=Y3qkJF5kgls',
        embedUrl: 'https://www.youtube.com/embed/Y3qkJF5kgls',
      },
    ],
    title: 'Caja4U — Ecosistema POS, ERP Comercial & Servidor de Licencias (v2.2.7)',
    summary:
      'Ecosistema comercial híbrido con más de 1.200 commits distribuidos en 3 sistemas (API Local Laravel, Cliente Nativo Flutter Windows/Android y Cloud License Server en Filament). Opera 100% offline con facturación electrónica ARCA/AFIP, hardware comercial e instaladores/OTA propios.',
    highlights: [
      '100% Offline + Multi-caja LAN ACID',
      'Facturación ARCA/AFIP SOAP & MP Point',
      'ESC/POS · Balanzas RS-232 · C++17 OTA',
    ],
    tags: [
      'Laravel 12',
      'Flutter Desktop & Android',
      'Filament',
      'ARCA/AFIP SOAP',
      'Mercado Pago Point/QR',
      'ESC/POS & RS-232',
      'C++17 OTA',
      'Ed25519',
    ],
    quoteOption: 'Caja4U — Punto de Venta (POS) & ERP',
    links: [
      {
        label: 'Demo ARCA & IVA (8:53)',
        url: 'https://www.youtube.com/watch?v=PqB5-Y5GFfo',
        kind: 'youtube',
        featured: true,
      },
      {
        label: 'Resumen POS (1:53)',
        url: 'https://www.youtube.com/watch?v=Y3qkJF5kgls',
        kind: 'youtube',
      },
      {
        label: 'Repo Backend (API)',
        url: 'https://github.com/GustavoGines/pos-base-api',
        kind: 'github',
      },
      {
        label: 'Repo Cliente (Flutter)',
        url: 'https://github.com/GustavoGines/pos-base-flutter',
        kind: 'github',
      },
    ],
    privateBadges: ['License Server · Repo Privado Comercial'],
    caseStudy: {
      challenge:
        'Los comercios argentinos necesitan cobrar en milisegundos aun cuando se corta internet, cumpliendo con ARCA/AFIP, integrando periféricos físicos de mostrador y recibiendo actualizaciones remotas sin intervención técnica manual.',
      architectureBlocks: [
        {
          heading: 'Backend Local (Laravel + MySQL 8.4)',
          detail:
            '33 controladores API, transacciones ACID, multi-caja concurrente en LAN sin deadlocks, cuentas corrientes, proveedores B2B, cartera de cheques, logística/remitos, Libro IVA Ventas y 26 permisos canónicos con autorización por PIN supervisor in-situ.',
        },
        {
          heading: 'Facturación Fiscal & FinTech',
          detail:
            'Integración directa SOAP X.509/PKCS#7 con ARCA/AFIP (WSAA/WSFEv1) para Facturas A/B/C, Notas de Crédito, QR RG 4291 y modo Servicios (Concepto 2/3) con contingencia offline automática; cobros integrados con Mercado Pago QR dinámico y terminales Point Smart.',
        },
        {
          heading: 'Hardware Comercial & App Móvil',
          detail:
            'Impresión térmica ESC/POS (TCP/IP y Windows Spooler 58/80mm + apertura de gaveta RJ-11), lectura de balanzas electrónicas por puerto serie RS-232 + códigos EAN-13 pesables, y app Android complementaria con escáner de cámara vía WebSockets.',
        },
        {
          heading: 'DRM, C++17 OTA & Distribución Nativa',
          detail:
            'Servidor central en Laravel + Filament con firmas criptográficas Ed25519 y hardware binding; actualizador OTA de doble fase con binario nativo updater.exe en C++17 (MSVC Win32) + Dart Isolates y suite de instaladores Inno Setup 7 con Win32 Job Objects.',
        },
      ],
      results:
        'Producto propio maduro (v2.2.7) desplegable en minutos en comercios reales, combinando latencia cero en línea de cajas con control centralizado de licencias y despliegues remotos seguros.',
    },
  },
  {
    id: 'saas-ecommerce-multitenant',
    filterCategory: 'SaaS E-Commerce',
    categoryLabel: 'Arquitectura SaaS Multi-Tienda (Minorista & Mayorista) · G3 Tecnología + JCG Electrónica',
    statusBadge: '158 Tests CI · G3 en Vivo',
    previewTheme: 'ecommerce',
    previewImage: '/projects/g3-tecnologia.webp',
    previewAlt: 'Captura real de G3 Tecnología (g3tecnologia.com.ar) en la plataforma SaaS Multi-Tenant de Dev4U',
    windowTitle: 'https://g3tecnologia.com.ar · SaaS Multi-Tenant (G3 + JCG)',
    gallery: [
      {
        group: 'G3 Tecnología',
        label: 'G3 · Portada Dark',
        src: '/projects/g3-tecnologia.webp',
        caption: 'Tenant 1 — G3 Tecnología (g3tecnologia.com.ar): Tienda activa en producción con tema tech-dark',
      },
      {
        group: 'G3 Tecnología',
        label: 'G3 · Tienda & 10% OFF',
        src: '/projects/g3-tienda.webp',
        caption: 'G3 Tecnología — Catálogo reactivo con filtros laterales y regla automática de 10% OFF en efectivo/transferencia',
      },
      {
        group: 'JCG Electrónica',
        label: 'JCG · Portada Light',
        src: '/projects/jcg-hero.webp',
        caption: 'Tenant 2 — JCG Electrónica: Mismo motor SaaS renderizando tema modern-light con buscador directo por modelo',
      },
      {
        group: 'JCG Electrónica',
        label: 'JCG · Regla Volumen',
        src: '/projects/jcg-promo.webp',
        caption: 'JCG Electrónica — Promoción inteligente que habilita lista Mayorista permanente al superar 10 unidades',
      },
      {
        group: 'JCG Electrónica',
        label: 'JCG · Lista Mayorista',
        src: '/projects/jcg-mayorista.webp',
        caption: 'JCG Electrónica — Catálogo aplicando precios mayoristas dinámicos, alertas "¡Quedan 2!" y stock en vivo',
      },
      {
        group: 'Panel Admin',
        label: 'Admin · KPIs & Ingresos',
        src: '/projects/saas-dashboard.webp',
        caption: 'Panel de Control SaaS — Facturación mensual, caja de hoy, ticket promedio, pedidos colgados y curva de 30 días',
      },
      {
        group: 'Panel Admin',
        label: 'Admin · Stock & Capital',
        src: '/projects/saas-ordenes-stock.webp',
        caption: 'Panel de Control SaaS — Últimas órdenes, ranking de más vendidos, alertas de stock crítico y capital inmovilizado',
      },
      {
        group: 'Panel Admin',
        label: 'Admin · Sync Caja4U POS',
        src: '/projects/saas-catalogo-sync.webp',
        caption: 'Gestión de Catálogo SaaS — Control de costos, precios de lista y sincronización automática con Caja4U POS',
      },
    ],
    videos: [],
    title: 'Plataforma SaaS E-Commerce Multi-Tenant (G3 Tecnología & JCG Electrónica)',
    summary:
      'Motor SaaS Multi-Tienda sobre Laravel 13, Livewire 3/Volt y stancl/tenancy v3 que opera comercios minoristas y mayoristas con identidades visuales independientes (tech-dark en G3 Tecnología y modern-light en JCG Electrónica), panel financiero de salud del negocio y sincronización con Caja4U POS.',
    highlights: [
      'Temas tech-dark (G3) & modern-light (JCG)',
      'Precios Minorista, Mayorista por Volumen & Efectivo',
      'Panel KPIs + Capital Inmovilizado + 158 Tests CI',
    ],
    tags: [
      'Laravel 13',
      'Livewire 3 / Volt',
      'stancl/tenancy v3',
      'Mercado Pago Webhooks',
      'Mayorista / Minorista',
      'POS Sync API',
      'PHPUnit (158 Tests)',
      'PHPStan',
    ],
    quoteOption: 'Tienda E-Commerce Minorista / Mayorista',
    links: [
      {
        label: 'Ver Tienda en Vivo (g3tecnologia.com.ar)',
        url: 'https://g3tecnologia.com.ar/',
        kind: 'live',
        featured: true,
      },
    ],
    privateBadges: ['JCG Electrónica · Próximo Lanzamiento', 'Repositorio SaaS Privado'],
    caseStudy: {
      challenge:
        'Operar múltiples tiendas online minoristas y mayoristas (G3 Tecnología en smartphones/hardware y JCG Electrónica en electrónica y controles mayoristas) bajo una única base de código mantenible, asegurando aislamiento total de datos por tienda, estética propia por marca y stock unificado con el punto de venta físico.',
      architectureBlocks: [
        {
          heading: 'Multi-Tenancy Aislado & Motor Dual de Temas (stancl/tenancy v3)',
          detail:
            'Base de datos, caché, sesiones y almacenamiento 100% aislados por dominio, permitiendo que G3 Tecnología opere en vivo con estética tech-dark y JCG Electrónica utilice el tema modern-light sobre el mismo núcleo.',
        },
        {
          heading: 'PricingService Centralizado (Minorista, Mayorista & Efectivo)',
          detail:
            'Única fuente de verdad para precios minoristas, desbloqueo automático de lista mayorista (por volumen de compra o cuenta VIP) y descuentos en efectivo/transferencia, integrado con Mercado Pago (Preferencias + Webhooks), Google OAuth e importación masiva Excel.',
        },
        {
          heading: 'Panel Ejecutivo de Salud del Negocio & Sync Caja4U POS',
          detail:
            'Dashboard con facturación del mes, caja diaria, ticket promedio, pedidos sin atender (>24h), valorización del capital inmovilizado, stock crítico y sincronización bidireccional vía API REST / Webhooks firmados con Caja4U POS.',
        },
        {
          heading: 'Calidad Verificada & Hardening en CI/CD',
          detail:
            '158 tests automatizados (21.632 assertions en PHPUnit 12), análisis estático PHPStan (0 errores), cifrado SafeEncrypted en DB y protección anti-SSRF en webhooks.',
        },
      ],
      results:
        'Plataforma SaaS en producción real (g3tecnologia.com.ar) lista para escalar múltiples comercios minoristas/mayoristas con control financiero completo y cero regresiones.',
    },
  },
  {
    id: 'maza-electricidad-b2b',
    filterCategory: 'Portales B2B & CRM',
    categoryLabel: 'Plataforma Corporativa Industrial B2B · Catálogo Técnico, Obras & Backoffice RFQ',
    statusBadge: 'Sistema B2B · Release Lista',
    previewTheme: 'automotive',
    previewImage: '/projects/maza-public-hero.webp',
    previewAlt: 'Captura real de Maza Electricidad — Plataforma Industrial B2B y Backoffice desarrollada por Dev4U',
    windowTitle: 'Maza Electricidad · Portal Industrial B2B + Backoffice RFQ',
    gallery: [
      {
        group: 'Sitio Público',
        label: 'Pública · Portada Industrial',
        src: '/projects/maza-public-hero.webp',
        caption: 'Sitio Público — Portada segmentada por Unidad de Negocio (Empresas, Organismos/Cooperativas y Residencial) con buscador ⌘K',
      },
      {
        group: 'Sitio Público',
        label: 'Pública · Marcas & Equipos',
        src: '/projects/maza-public-destacados.webp',
        caption: 'Sitio Público — Fabricantes homologados IEC/IRAM (ABB, Finder, Prysmian, Schneider, Siemens, WEG) y fichas con SKU técnico',
      },
      {
        group: 'Sitio Público',
        label: 'Pública · Catálogo Técnico',
        src: '/projects/maza-public-catalogo.webp',
        caption: 'Sitio Público — Catálogo Industrial filtrable por código SKU, rubro electromecánico y fabricante sin requerir login',
      },
      {
        group: 'Sitio Público',
        label: 'Pública · Pliego "Mi Consulta"',
        src: '/projects/maza-public-rfq-drawer.webp',
        caption: 'Sitio Público — Drawer interactivo de Pliego B2B / RFQ ("Mi Consulta") para presupuestar equipos y materiales en 2 pasos',
      },
      {
        group: 'Sitio Público',
        label: 'Pública · Licitaciones & Mapa',
        src: '/projects/maza-public-licitaciones.webp',
        caption: 'Sitio Público — Canal de obras/licitaciones, geolocalización de Casa Central y arquitectura institucional completa',
      },
      {
        group: 'Backoffice Admin',
        label: 'Admin · Panel Ejecutivo',
        src: '/projects/maza-admin-dashboard.webp',
        caption: 'Backoffice B2B — Centro de Control con KPIs en vivo, Pipeline de estado de solicitudes y telemetría comercial de 14 días',
      },
      {
        group: 'Backoffice Admin',
        label: 'Admin · Demanda Técnica',
        src: '/projects/maza-admin-demanda.webp',
        caption: 'Backoffice B2B — Bandeja reciente de pliegos corporativos (COT-2026-*) y ranking de equipos industriales más cotizados',
      },
      {
        group: 'Backoffice Admin',
        label: 'Admin · Pliegos PDF & CSV',
        src: '/projects/maza-admin-cotizaciones.webp',
        caption: 'Backoffice B2B — Gestión unificada de Pliegos (COT) y Consultas (CON) con búsqueda por CUIT, impresión PDF A4 y exportación CSV',
      },
      {
        group: 'Backoffice Admin',
        label: 'Admin · CMS de Obras',
        src: '/projects/maza-admin-obras.webp',
        caption: 'Backoffice B2B — Gestor del portfolio de obras de ingeniería (Subestaciones, Celdas SF6, Alumbrado LED) y destacados en Home',
      },
      {
        group: 'Backoffice Admin',
        label: 'Admin · API & Webhooks POS',
        src: '/projects/maza-admin-pos-api.webp',
        caption: 'Backoffice B2B — Conector API REST (/api/v1/*) y Webhooks firmados con HMAC-SHA256 para sincronizar stock con el POS físico',
      },
    ],
    videos: [
      {
        id: '0P8pDS0zUMY',
        tabLabel: 'Recorrido Plataforma B2B & Backoffice (3:19)',
        title: 'Propuesta Plataforma Web B2B y Panel de Gestión — Maza Electricidad | Dev4U',
        watchUrl: 'https://www.youtube.com/watch?v=0P8pDS0zUMY',
        embedUrl: 'https://www.youtube.com/embed/0P8pDS0zUMY',
      },
    ],
    title: 'Maza Electricidad — Plataforma Corporativa Industrial B2B, Pliegos RFQ & Backoffice',
    summary:
      'Ecosistema web independiente diseñado a medida para ingeniería y provisión eléctrica industrial (IRAM/AEA/IEC). Combina un portal técnico con armado de pliegos de cotización sin registro ("Mi Consulta") y un Backoffice B2B completo con pipeline comercial, CMS de obras e integración API/HMAC con POS.',
    highlights: [
      'UX Editorial Industrial + Buscador ⌘K',
      'Pliegos RFQ (COT-*) con PDF A4 & CSV',
      'Backoffice Pipeline + CMS Obras + API POS',
    ],
    tags: [
      'Laravel 13',
      'Livewire 3',
      'Alpine.js',
      'Tailwind CSS',
      'B2B RFQ Pipeline',
      'PDF A4 & CSV',
      'CMS Obras',
      'API REST & HMAC POS',
    ],
    quoteOption: 'Plataforma Corporativa, Portal B2B (RFQ) o CRM a Medida',
    links: [
      {
        label: 'Ver Video Demo B2B (3:19)',
        url: 'https://www.youtube.com/watch?v=0P8pDS0zUMY',
        kind: 'youtube',
        featured: true,
      },
    ],
    privateBadges: ['Repositorio Privado de Cliente'],
    caseStudy: {
      challenge:
        'Una empresa de ingeniería y materiales eléctricos de media/baja tensión atiende a constructoras, cooperativas eléctricas, organismos estatales y desarrollos residenciales: requiere una interfaz técnica de alta autoridad (muy distinta a una tienda minorista) para armar pliegos de obra y gestionar cotizaciones complejas.',
      architectureBlocks: [
        {
          heading: 'Portal Técnico Industrial & Unidades de Negocio',
          detail:
            'Diseño editorial propio segmentado en Empresas Privadas, Organismos Estatales/Cooperativas y Soluciones Residenciales; catálogo de fabricantes certificados (ABB, Finder, Prysmian, Schneider, Siemens, WEG) con filtros por código SKU, normativa IEC/IRAM y buscador instantáneo (⌘K).',
        },
        {
          heading: 'Motor de Pliegos B2B ("Mi Consulta" / RFQ Sin Fricción)',
          detail:
            'Drawer interactivo en 2 pasos donde ingenieros o compradores suman transformadores, grupos electrógenos o tableros sin obligación de login, generando pliegos trazables (COT-2026-XXXX) con notificación asíncrona y derivación sectorizada (Ventas Materiales vs. Obras y Proyectos).',
        },
        {
          heading: 'Centro de Control Backoffice B2B & CMS de Obras',
          detail:
            'Panel ejecutivo con KPIs, pipeline visual de estados (Nuevas, En proceso técnico, Presupuesto enviado, Cerradas), ranking de demanda técnica por equipo, búsqueda por CUIT, impresión de hojas A4/PDF, exportación CSV y gestor CMS de obras y proyectos (PRJ-*).',
        },
        {
          heading: 'Conector API REST & Webhooks HMAC-SHA256 para POS Local',
          detail:
            'Módulo nativo de integración con tienda física mediante endpoints /api/v1/health y /api/v1/inventory/update, generación de API Access Tokens y firma criptográfica HMAC-SHA256 en webhooks salientes.',
        },
      ],
      results:
        'Plataforma B2B integral lista para operar que digitaliza de punta a punta la recepción de pliegos técnicos, licitaciones y exhibición de obras de ingeniería.',
    },
  },
  {
    id: 'motos-de-la-cruz',
    filterCategory: 'Portales B2B & CRM',
    categoryLabel: 'Plataforma Comercial a Medida · Design-to-Code (Figma) · CRM',
    statusBadge: 'Multi-Sucursal · Release Lista',
    previewTheme: 'automotive',
    previewImage: '/projects/motos-delacruz.webp',
    previewAlt: 'Captura real de la plataforma web Moto’s de la Cruz (Turbo S.R.L.) desarrollada por Dev4U',
    windowTitle: 'Moto’s de la Cruz · Catálogo Multidivisa + CRM Kanban',
    gallery: [
      {
        group: 'Sitio Público',
        label: 'Portada Comercial',
        src: '/projects/motos-delacruz.webp',
        caption: 'Portada comercial Design-to-Code desde Figma con carrito de consulta y asesor WhatsApp',
      },
      {
        group: 'Sitio Público',
        label: 'Ficha & Galería',
        src: '/projects/motos-galeria.webp',
        caption: 'Ficha de vehículo interactiva con galería detallada de terminaciones',
      },
    ],
    videos: [
      {
        id: 'lw-ITSxkO_A',
        tabLabel: 'Recorrido Completo Web + Panel CMS/CRM (8:06)',
        title: "Plataforma Web y Panel de Gestión a medida | Moto's de la Cruz por Dev4U",
        watchUrl: 'https://www.youtube.com/watch?v=lw-ITSxkO_A',
        embedUrl: 'https://www.youtube.com/embed/lw-ITSxkO_A',
      },
    ],
    title: "Moto's de la Cruz (Turbo S.R.L.) — Plataforma Automotriz Multi-Rubro, CMS & CRM",
    summary:
      'Plataforma comercial integral para concesionaria líder en Formosa (Motos, Autos y Bicicletas). Construida en Laravel 13 (PHP 8.4) y Livewire 3 implementando fielmente su Design System en Figma, con catálogo multidivisa, toma de usados, cartelería QR para salón, CMS y CRM Kanban.',
    highlights: [
      'Design-to-Code 1:1 desde Figma',
      'Cartelería PDF/QR para salón físico',
      'CRM Kanban + Router WhatsApp en cascada',
    ],
    tags: [
      'Laravel 13 (PHP 8.4)',
      'Livewire 3',
      'Alpine.js',
      'Figma Design System',
      'CRM Kanban',
      'PDF & QR',
      'Chart.js',
      'RBAC Security',
    ],
    quoteOption: 'Plataforma Corporativa, Portal B2B (RFQ) o CRM a Medida',
    links: [
      {
        label: 'Ver Demo Web + Panel (8:06)',
        url: 'https://www.youtube.com/watch?v=lw-ITSxkO_A',
        kind: 'youtube',
        featured: true,
      },
    ],
    privateBadges: ['Repositorio Privado de Cliente'],
    caseStudy: {
      challenge:
        'Digitalizar la operación comercial de 3 sucursales y 3 rubros vehiculares (0km y Usados) evitando desfasajes cambiarios, capturando leads calificados con intención de permuta y distribuyendo cada consulta automáticamente al vendedor o sucursal correcta por WhatsApp.',
      architectureBlocks: [
        {
          heading: 'Experiencia Pública & Design-to-Code',
          detail:
            'Traducción 1:1 desde tokens de Figma, megamenú modal interactivo de cero redirección, comparador de fichas técnicas, galerías con variantes de color, política de precios excluyente (ARS / USD / A confirmar) y flujo guiado de entrega de usado en parte de pago.',
        },
        {
          heading: 'Backoffice CMS, Cartelería PDF/QR & CRM Kanban',
          detail:
            'Panel administrativo con RBAC híbrido, actualización masiva de precios, generador de carteles PDF con QR para exhibición física en salón, tablero CRM Kanban con bitácora de seguimiento, exportación CSV y enrutador inteligente en cascada hacia WhatsApp (Sucursal → Rubro → Número Central).',
        },
        {
          heading: 'Analítica Gerencial & Seguridad Día 1',
          detail:
            'Dashboard ejecutivo con Chart.js (visitas, modelos más demandados, conversión a WhatsApp y mapa de calor por localidad), SecureUploadService con validación estricta de MIME real, honeypot/throttling anti-spam, Larastan/PHPStan y CI con auditoría de vulnerabilidades.',
        },
      ],
      results:
        'Unificación del salón físico (vía cartelería QR conectada a precios actualizados) con el embudo comercial digital y derivación automática de leads calificados a cada sucursal.',
    },
  },
  {
    id: '180-app-ia',
    filterCategory: 'IA & Mobile',
    categoryLabel: 'Mobile/Desktop App + Inteligencia Artificial Conversacional (HITL)',
    statusBadge: 'v2.4 · 33 Releases Prod',
    previewTheme: 'ai',
    previewImage: null,
    windowTitle: '180ia://whatsapp-multimodal + flutter-hitl-copilot',
    previewStats: [
      { label: 'Madurez', value: '33 Releases' },
      { label: 'IA WhatsApp', value: 'Audio + Visión' },
      { label: 'In-App AI', value: 'HITL Copilot' },
    ],
    gallery: [],
    videos: [],
    title: '180App & 180IA (v2.4) — Gestión Multiplataforma & Agentes Autónomos de IA',
    summary:
      'Ecosistema productivo end-to-end para gastronomía/pastelería compuesto por app multiplataforma en Flutter, API REST cloud en Laravel (33 releases en producción) y agentes de IA en WhatsApp e in-app con transcripción de voz, visión y creación asistida de catálogo.',
    highlights: [
      'Agente WhatsApp: Whisper + Visión + Tool Calling',
      'Copilot HITL con draft_product_card en 1 toque',
      'Flutter Multiplataforma + Cloudflare R2',
    ],
    tags: [
      'Flutter Multiplataforma',
      'Laravel API',
      'OpenAI (Whisper & Vision)',
      'n8n & Chatwoot',
      'Tool Calling & HITL',
      'Cloudflare R2',
      'Firebase FCM',
      'Docker CI/CD',
    ],
    quoteOption: 'Agentes Autónomos de IA & Automatización WhatsApp',
    links: [
      {
        label: 'Repo Backend (180-API)',
        url: 'https://github.com/GustavoGines/180-API',
        kind: 'github',
        featured: true,
      },
      {
        label: 'Repo App (180-flutter)',
        url: 'https://github.com/GustavoGines/180-flutter',
        kind: 'github',
      },
    ],
    privateBadges: ['Workflows IA & Prompting Comercial'],
    caseStudy: {
      challenge:
        'Automatizar la atención y cotización compleja de pedidos personalizados por WhatsApp (donde los clientes envían audios e imágenes de referencia a cualquier hora) y acelerar la carga operativa diaria desde el celular.',
      architectureBlocks: [
        {
          heading: '180IA (Agente Autónomo en WhatsApp)',
          detail:
            'Orquestación con n8n + Chatwoot + OpenAI API con identificación de clientes recurrentes, transcripción de notas de voz (Whisper), análisis visual de imágenes, cálculo dinámico de porciones/precios considerando campañas activas y registro directo de pedidos mediante Tool Calling.',
        },
        {
          heading: 'Copilot In-App con Human-in-the-Loop (HITL)',
          detail:
            'Asistente por voz y chat integrado en Flutter con Smart Handoff y AI Catalog Drafting: la IA interpreta la intención del operador, empaqueta un widget interactivo (draft_product_card) y pre-completa formularios nativos para validación humana en 1 toque.',
        },
        {
          heading: 'App Flutter & Cloud Backend Escalable',
          detail:
            'Arquitectura modular por features (Android, iOS, Web, Desktop), dashboard financiero con caché de TTL dinámico, API Laravel + Sanctum con Cloudflare R2 / AWS S3, notificaciones push Firebase (FCM), sincronización con Google Calendar, Mailgun, Docker y despliegue continuo vía GitHub Actions.',
        },
      ],
      results:
        'Atención comercial y cotización multimodal 24/7 sin perder el toque humano, respaldada por 33 releases continuas en operación real.',
    },
  },
];
