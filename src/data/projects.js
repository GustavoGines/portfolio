export const PROJECT_CATEGORIES = [
  'Todos',
  'POS & ERP',
  'SaaS E-Commerce',
  'Plataformas & CRM',
  'IA & Mobile',
];

export const PROJECTS_DATA = [
  {
    id: 'caja4u-pos-erp',
    filterCategory: 'POS & ERP',
    categoryLabel: 'Producto Propio SaaS / On-Premise · Desktop & Mobile ERP',
    statusBadge: 'v2.2.7 · En Producción',
    previewTheme: 'pos',
    previewImage: '/projects/caja4u-ui.webp',
    previewAlt: 'Captura real de Caja4U POS & ERP — Interfaz de escritorio Windows y módulos activos',
    windowTitle: 'Caja4U Desktop · Facturación ARCA + Multi-Caja LAN',
    gallery: [
      {
        src: '/projects/caja4u-ui.webp',
        caption: 'Caja4U Desktop — Panel de Licencia Premium y +16 módulos operativos',
      },
      {
        src: '/projects/caja4u-cover.webp',
        caption: 'Identidad oficial Caja4U Punto de Venta by Dev4U',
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
    categoryLabel: 'Arquitectura SaaS Multi-Tienda · G3 Tecnología en Vivo + Tenants B2C/B2B (JCG, Maza)',
    statusBadge: '158 Tests CI · En Producción',
    previewTheme: 'ecommerce',
    previewImage: '/projects/g3-tecnologia.webp',
    previewAlt: 'Captura real en vivo de G3 Tecnología (g3tecnologia.com.ar) corriendo sobre SaaS Multi-Tenant Dev4U',
    windowTitle: 'https://g3tecnologia.com.ar · saas-multitenant',
    gallery: [
      {
        src: '/projects/g3-tecnologia.webp',
        caption: 'G3 Tecnología (g3tecnologia.com.ar) — Tienda B2C activa en producción (tema tech-dark)',
      },
      {
        src: '/projects/maza-b2b.webp',
        caption: 'Maza Electricidad — Portal Catálogo Industrial B2B con cotizador RFQ "Mi Consulta"',
      },
      {
        src: '/projects/maza-admin.webp',
        caption: 'Acceso Backoffice Administrativo aislado por Tenant',
      },
    ],
    videos: [
      {
        id: '0P8pDS0zUMY',
        tabLabel: 'Demo Plataforma B2B — Maza Electricidad (3:19)',
        title: 'Propuesta Plataforma Web B2B y Panel de Gestión — Maza Electricidad | Dev4U',
        watchUrl: 'https://www.youtube.com/watch?v=0P8pDS0zUMY',
        embedUrl: 'https://www.youtube.com/embed/0P8pDS0zUMY',
      },
    ],
    title: 'Plataforma SaaS E-Commerce Multi-Tenant (B2C Minorista/Mayorista & B2B Industrial)',
    summary:
      'Evolución desde un e-commerce individual hacia una plataforma SaaS Multi-Tenant sobre Laravel 13, Livewire 3/Volt y stancl/tenancy v3. Soporta tiendas B2C/mayoristas con Mercado Pago y portales industriales B2B de cotización (RFQ), sincronizados bidireccionalmente con Caja4U POS.',
    highlights: [
      'Multi-Tenancy aislado por dominio',
      'Precios B2C/Mayorista + Portal B2B RFQ',
      '158 Tests (21.632 assertions) & PHPStan',
    ],
    tags: [
      'Laravel 13',
      'Livewire 3 / Volt',
      'Multi-Tenancy',
      'Mercado Pago API',
      'B2B RFQ',
      'POS Sync API',
      'PHPUnit (158 Tests)',
      'PHPStan',
    ],
    quoteOption: 'E-Commerce B2C / Mayorista o Catálogo B2B',
    links: [
      {
        label: 'Ver Tienda en Vivo (G3 Tecnología)',
        url: 'https://g3tecnologia.com.ar/',
        kind: 'live',
        featured: true,
      },
      {
        label: 'Demo Video B2B (Maza · 3:19)',
        url: 'https://www.youtube.com/watch?v=0P8pDS0zUMY',
        kind: 'youtube',
      },
    ],
    privateBadges: ['Repositorio SaaS Privado'],
    caseStudy: {
      challenge:
        'Operar múltiples comercios de rubros muy distintos (electrónica minorista/mayorista e industria eléctrica B2B) bajo una única base de código mantenible, garantizando aislamiento total de datos, cero regresión entre clientes y stock unificado con el punto de venta físico.',
      architectureBlocks: [
        {
          heading: 'Multi-Tenancy Aislado (stancl/tenancy v3)',
          detail:
            'Base de datos, caché, sesiones, almacenamiento y motor de temas independientes por dominio: G3 Tecnología actualmente activo en vivo (tech-dark), junto a entornos configurados para JCG Electrónica (modern-light) y Maza Electricidad (catálogo industrial B2B).',
        },
        {
          heading: 'Reglas de Negocio Duales (B2C + B2B RFQ)',
          detail:
            'PricingService centralizado como única fuente de verdad (listas minorista, mayorista VIP/por volumen y descuento efectivo/transferencia), checkout con Mercado Pago (Preferencias + Webhooks), Google OAuth e importación masiva Excel; más modo Catálogo Industrial B2B con drawer "Mi Consulta", solicitudes de cotización transaccionales (COT-2026-XXXX), fichas técnicas PDF, despacho SMTP asíncrono y derivación a WhatsApp.',
        },
        {
          heading: 'Omnicanalidad POS & Hardening de Seguridad',
          detail:
            'API REST /api/v1 y webhooks asíncronos bidireccionales con Caja4U POS (PosSyncLog), cifrado de secretos en DB (SafeEncrypted), protección anti-SSRF (WebhookUrlValidator) y cabeceras estrictas de seguridad.',
        },
        {
          heading: 'Calidad Verificada en Integración Continua',
          detail:
            '158 tests automatizados (21.632 assertions en PHPUnit 12), análisis estático PHPStan con 0 errores, Laravel Pint y auditoría continua de vulnerabilidades (CVEs).',
        },
      ],
      results:
        'Arquitectura SaaS en producción que permite incorporar nuevos comercios B2C o distribuidoras B2B con aislamiento estricto, stock omnicanal sincronizado y despliegues libres de regresiones.',
    },
  },
  {
    id: 'motos-de-la-cruz',
    filterCategory: 'Plataformas & CRM',
    categoryLabel: 'Plataforma Comercial a Medida · Design-to-Code (Figma) · CRM',
    statusBadge: 'Multi-Sucursal · Release Lista',
    previewTheme: 'automotive',
    previewImage: '/projects/motos-delacruz.webp',
    previewAlt: 'Captura real de la plataforma web Moto’s de la Cruz (Turbo S.R.L.) desarrollada por Dev4U',
    windowTitle: 'Moto’s de la Cruz · Catálogo Multidivisa + CRM Kanban',
    gallery: [
      {
        src: '/projects/motos-delacruz.webp',
        caption: 'Portada comercial Design-to-Code desde Figma con carrito de consulta y asesor WhatsApp',
      },
      {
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
    title: 'Motos de la Cruz (Turbo S.R.L.) — Plataforma Automotriz Multi-Rubro, CMS & CRM',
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
    quoteOption: 'Plataforma Web Corporativa, CMS & CRM a Medida',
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
