export const SOLUTIONS_LIST = [
  {
    id: 'caja4u-pos',
    iconKey: 'pos',
    ribbon: 'Producto Propio · Llave en Mano',
    title: 'Caja4U — Punto de Venta (POS) & ERP Comercial',
    selectOption: 'Caja4U — Punto de Venta (POS) & ERP',
    description:
      'Sistema integral para comercios minoristas, mayoristas y distribuidoras. Opera a velocidad nativa en mostrador aun sin conexión a internet y escala a múltiples cajas en red local.',
    features: [
      'Facturación electrónica directa ARCA/AFIP (Facturas A/B/C, Notas de Crédito y QR oficial).',
      'Multi-caja en LAN, operación 100% offline, cuentas corrientes, proveedores y cheques.',
      'Integración con balanzas RS-232, impresoras térmicas ESC/POS, Mercado Pago QR/Point y OTA.',
    ],
    tags: ['ARCA / AFIP', 'Offline-First', 'Multi-Caja LAN', 'Mercado Pago Point/QR'],
    ctaLabel: 'Solicitar Demo de Caja4U',
  },
  {
    id: 'ecommerce-saas',
    iconKey: 'ecommerce',
    ribbon: 'Alta Conversión · B2C & B2B',
    title: 'E-Commerce B2C, Mayoristas & Catálogos B2B',
    selectOption: 'E-Commerce B2C / Mayorista o Catálogo B2B',
    description:
      'Tiendas online rápidas y escalables con reglas comerciales reales para vender al consumidor final, a revendedores mayoristas o mediante cotización industrial corporativa.',
    features: [
      'Listas de precios diferenciadas (minorista, mayorista VIP/volumen y descuento efectivo).',
      'Modo Catálogo Industrial B2B con solicitudes de cotización (RFQ) y fichas técnicas PDF.',
      'Cobros con Mercado Pago y sincronización bidireccional de stock con el mostrador físico.',
    ],
    tags: ['B2C & Mayorista', 'Catálogo B2B (RFQ)', 'Mercado Pago', 'Sync POS'],
    ctaLabel: 'Cotizar Tienda / Portal B2B',
  },
  {
    id: 'ai-agents',
    iconKey: 'ai',
    ribbon: 'Atención 24/7 · IA Multimodal',
    title: 'Agentes Autónomos de IA & Automatización',
    selectOption: 'Agentes Autónomos de IA & Automatización WhatsApp',
    description:
      'Asistentes inteligentes para WhatsApp y copilotos operativos internos (OpenAI, n8n, Chatwoot) conectados en tiempo real a tu catálogo, reglas de precios y base de datos.',
    features: [
      'Transcripción de audios (Whisper) y análisis visual de imágenes enviadas por clientes.',
      'Cotización dinámica automática y registro directo de pedidos mediante Tool Calling.',
      'Derivación inteligente a un asesor humano ("Smart Handoff") y copilotos in-app (HITL).',
    ],
    tags: ['WhatsApp 24/7', 'OpenAI Whisper & Vision', 'n8n + Chatwoot', 'Smart Handoff'],
    ctaLabel: 'Automatizar con IA',
  },
  {
    id: 'custom-web-crm',
    iconKey: 'platform',
    ribbon: 'Design-to-Code · Sistemas a Medida',
    title: 'Plataformas Web Corporativas, CMS & CRM a Medida',
    selectOption: 'Plataforma Web Corporativa, CMS & CRM a Medida',
    description:
      'Plataformas comerciales diseñadas desde Figma hasta producción en Laravel 13 + Livewire 3 para concesionarias, empresas multi-sucursal y operaciones de servicios.',
    features: [
      'Catálogos avanzados multidivisa (ARS/USD), comparadores y cartelería PDF con QR para salón.',
      'Paneles administrativos seguros (RBAC) y tableros CRM Kanban con bitácora comercial.',
      'Enrutamiento inteligente de leads hacia WhatsApp por sucursal/rubro y analítica en vivo.',
    ],
    tags: ['Figma a Laravel 13', 'CRM Kanban', 'Cartelería PDF/QR', 'Analítica Comercial'],
    ctaLabel: 'Desarrollar Plataforma a Medida',
  },
];

export const QUOTE_SERVICE_OPTIONS = SOLUTIONS_LIST.map((s) => s.selectOption).concat([
  'Consultoría de Arquitectura / Integración a Medida',
]);
