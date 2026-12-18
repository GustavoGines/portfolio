# Dev4U — Software a medida, Sistemas POS/ERP & IA (`dev4u.com.ar`)

Sitio web corporativo oficial de **Dev4U** (*"Desarrollamos para vos"*) y portafolio de ingeniería de su fundador **Gustavo Alejandro Ginés** (Técnico Universitario en Programación — UTN).

Diseñado con estrategia de **doble audiencia**:
1. **Empresas, Comercios y PyMEs:** Catálogo comercial de soluciones llave en mano (**Caja4U POS/ERP Fiscal**, **SaaS E-Commerce B2C/B2B**, **Agentes Autónomos de IA en WhatsApp** y **Plataformas Web / CRM a Medida**) con cotizador rápido directo a WhatsApp.
2. **Reclutadores IT, CTOs y Líderes Técnicos:** Casos de estudio con desglose arquitectónico profundo, métricas verificables (+1.550 contribuciones anuales, +158 tests en CI/CD, C++17 OTA, Ed25519, Multi-Tenancy), enlaces a repositorios públicos y descarga directa de CV.

---

## Arquitectura del Repositorio

```text
├── index.html                 # SEO es-AR, Open Graph, Twitter Cards & Schema.org Dual (@graph)
├── vercel.json                # Cabeceras de seguridad HTTP y políticas de caché
├── public/
│   ├── favicon.svg            # Isotipo vectorial oficial Dev4U
│   ├── og-dev4u.jpg           # Tarjeta social Open Graph / WhatsApp (1024x684)
│   ├── dev4u-particles.mp4    # Animación oficial de marca optimizada y sin audio
│   ├── dev4u-poster.jpg       # Poster instantáneo de carga
│   ├── CV_Gustavo_Gines.pdf   # CV técnico descargable
│   ├── profile.jpg            # Fotografía del fundador
│   ├── robots.txt             # Directivas de indexación para dev4u.com.ar
│   ├── sitemap.xml            # Mapa del sitio XML
│   └── site.webmanifest       # Manifiesto Web App
└── src/
    ├── data/                  # Capa de datos desacoplada (Single Source of Truth)
    │   ├── socials.js         # Canales oficiales Dev4U y enlaces del fundador
    │   ├── metrics.js         # Métricas verificables 2025–2026
    │   ├── services.js        # Líneas de producto y soluciones
    │   ├── projects.js        # Casos de estudio detallados (Caja4U, SaaS, Turbo SRL, 180IA)
    │   └── skills.js          # Pilares tecnológicos Senior y metodología
    ├── components/
    │   ├── Dev4ULogo.jsx      # Logotipo e isotipo SVG vectorial reutilizable
    │   ├── Navbar.jsx         # Barra fija + Drawer móvil accesible (cierre con Escape)
    │   ├── Hero.jsx           # Propuesta dual + Animación + Barra de métricas
    │   ├── Services.jsx       # 4 Líneas de producto (#services)
    │   ├── Projects.jsx       # Casos de estudio con filtros y modal arquitectónico (#projects)
    │   ├── Skills.jsx         # Stack en producción y proceso de ingeniería (#skills)
    │   ├── Founder.jsx        # Perfil del fundador Gustavo Ginés (#founder)
    │   └── Contact.jsx        # Conversión dual (Empresas WhatsApp + Reclutadores Toast) (#contact)
    ├── App.jsx
    ├── index.css              # Design System Dev4U responsive (320px a 4K + reduced-motion)
    └── main.jsx
```

---

## Desarrollo y Compilación (`pnpm`)

> Este proyecto utiliza exclusivamente **`pnpm`** para la gestión de paquetes.

```bash
# Instalar dependencias
pnpm install

# Levantar entorno local
pnpm dev

# Ejecutar linter (Oxlint — 0 warnings / 0 errors)
pnpm run lint

# Generar build de producción en dist/
pnpm run build

# Previsualizar build de producción
pnpm preview
```

---

## Checklist Rápido al Habilitarse `dev4u.com.ar` en NIC.ar

1. **Delegación DNS en NIC Argentina (TAD):**
   - Si desplegás en **Vercel**: delegar a `ns1.vercel-dns.com` y `ns2.vercel-dns.com` (o delegar a **Cloudflare** gratis y apuntar registro `A` `@` a `76.76.21.21` y `CNAME` `www` a `cname.vercel-dns.com`).
2. **Dominio Principal & Redirección:**
   - Configurar `dev4u.com.ar` como dominio primario y `www.dev4u.com.ar` con redirección `308` hacia `https://dev4u.com.ar`.
3. **Correo Corporativo (`contacto@dev4u.com.ar`):**
   - Si usás **Cloudflare Email Routing** (gratuito), podés redirigir instantáneamente todo lo que llegue a `contacto@dev4u.com.ar` (y `gustavo@dev4u.com.ar`) directo a tu bandeja actual sin costo mensual, o vincular Google Workspace / Zoho Mail.
