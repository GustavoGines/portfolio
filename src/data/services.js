export const SOLUTIONS_LIST = [
  {
    id: 'caja4u-pos',
    iconKey: 'pos',
    brandIcon: '/projects/caja4u-mark.webp',
    brandVideo: '/projects/caja4u-anim.mp4',
    brandPoster: '/projects/caja4u-logo.webp',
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
    ribbon: 'Alta Conversión · Minorista & Mayorista',
    title: 'Plataformas E-Commerce Minoristas & Mayoristas',
    selectOption: 'Tienda E-Commerce Minorista / Mayorista',
    description:
      'Tiendas online ultrarrápidas con estética personalizada por marca, listas de precios dinámicas, cobros automatizados y control financiero de inventario en tiempo real.',
    features: [
      'Listas de precios diferenciadas (minorista, mayorista automático por volumen/VIP y efectivo).',
      'Panel ejecutivo con KPIs de facturación, stock crítico, capital inmovilizado e importación Excel.',
      'Cobros con Mercado Pago (Webhooks) y sincronización bidireccional con Caja4U POS.',
    ],
    tags: ['Minorista & Mayorista', 'Mercado Pago', 'Dashboard KPIs', 'Sync Caja4U POS'],
    ctaLabel: 'Cotizar Tienda Online',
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
    ribbon: 'Sistemas a Medida · B2B, CMS & CRM',
    title: 'Plataformas Corporativas, Portales B2B (RFQ) & CRM',
    selectOption: 'Plataforma Corporativa, Portal B2B (RFQ) o CRM a Medida',
    description:
      'Sistemas web diseñados a medida para industrias, distribuidoras técnicas y concesionarias multi-sucursal con flujos comerciales propios y backoffice ejecutivo.',
    features: [
      'Portales industriales B2B con pliegos de cotización (RFQ sin login), fichas PDF y gestión de obras.',
      'Catálogos multidivisa (ARS/USD) desde Figma, comparadores y cartelería PDF con QR para salón.',
      'Backoffice con pipeline de presupuestos, CRM Kanban, exportación CSV/A4 y conector API POS.',
    ],
    tags: ['Portal B2B (RFQ)', 'Figma a Laravel 13', 'CRM Kanban', 'Backoffice & API POS'],
    ctaLabel: 'Desarrollar Sistema a Medida',
  },
];

export const QUOTE_SERVICE_OPTIONS = SOLUTIONS_LIST.map((s) => s.selectOption).concat([
  'Consultoría de Arquitectura / Integración a Medida',
]);
