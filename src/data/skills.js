export const ENGINEERING_PILLARS = [
  {
    id: 'backend-saas',
    iconKey: 'server',
    title: 'Backend & Arquitectura SaaS',
    items: [
      'PHP 8.3 / 8.4 & Laravel (11–13)',
      'Livewire 3 & Volt · Filament Admin',
      'Multi-Tenancy (stancl/tenancy v3)',
      'APIs RESTful & SOAP (WSAA / WSFEv1)',
      'Colas Asíncronas, Eventos & Webhooks',
    ],
  },
  {
    id: 'frontend-multiplatform',
    iconKey: 'devices',
    title: 'Frontend, Desktop & Mobile',
    items: [
      'Flutter (Windows Desktop, Android, iOS, Web) & Dart',
      'React 19 & Vite · JavaScript / TypeScript',
      'Alpine.js & Tailwind CSS',
      'Visualización Analítica con Chart.js',
      'Design-to-Code 1:1 desde Figma',
    ],
  },
  {
    id: 'ai-fintech-hardware',
    iconKey: 'cpu',
    title: 'IA, FinTech & Hardware Comercial',
    items: [
      'OpenAI API (Tool Calling, Whisper, Vision & HITL)',
      'Orquestación con n8n & Chatwoot Omnicanal',
      'Facturación Electrónica ARCA / AFIP',
      'Mercado Pago (Checkout, Webhooks, QR & Point)',
      'Impresión ESC/POS, Balanzas RS-232 & WebSockets',
    ],
  },
  {
    id: 'data-cloud-qa',
    iconKey: 'shield',
    title: 'Datos, Cloud, DevOps & Calidad',
    items: [
      'MySQL 8.4 · PostgreSQL · SQLite · Redis',
      'Docker & GitHub Actions (CI/CD & Updates OTA)',
      'Cloudflare (R2, Tunnels) · AWS S3 · Render',
      'Inno Setup 7 & C++17 Win32 Native Updater',
      'PHPUnit (+158 tests) · PHPStan · Pint · Ed25519 · Anti-SSRF',
    ],
  },
];

export const DELIVERY_PROCESS = [
  {
    step: '01 · Diagnóstico',
    title: 'Relevamiento Operativo',
    description:
      'Analizamos el flujo real de ventas, mostrador, stock o atención al cliente para atacar cuellos de botella concretos.',
  },
  {
    step: '02 · Arquitectura',
    title: 'Diseño UX & Modelo Técnico',
    description:
      'Traducimos desde Figma y definimos si tu operación rinde mejor en la nube, Multi-Tenant o híbrida offline-first.',
  },
  {
    step: '03 · Construcción',
    title: 'Ingeniería Verificada en CI',
    description:
      'Desarrollamos con entregas iterativas, suites de tests automatizados, análisis estático y seguridad desde el día 1.',
  },
  {
    step: '04 · Producción',
    title: 'Despliegue, OTA & Evolución',
    description:
      'Puesta en marcha acompañada, instaladores firmados o despliegue cloud, monitoreo y evolución continua.',
  },
];
