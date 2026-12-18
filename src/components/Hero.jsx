import React from 'react';
import {
  Layers,
  MessageCircle,
  Download,
  UserCheck,
  Bot,
} from 'lucide-react';
import { IMPACT_METRICS } from '../data/metrics';
import { DEV4U_SOCIALS, buildWhatsAppLink } from '../data/socials';

const Hero = () => {
  const heroWhatsAppHref = buildWhatsAppLink(
    '¡Hola Dev4U! 👋 Vengo desde dev4u.com.ar y me gustaría consultar por una solución de software / IA para mi negocio.'
  );

  return (
    <section id="inicio" className="hero bg-circuit-pattern">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="status-dot" aria-hidden="true" />
              <span>Dev4U · Software a medida, ERP/POS &amp; IA en Producción</span>
            </div>

            <h1 className="hero-title">
              Ingeniería de software comercial y{' '}
              <span className="text-gradient">
                Agentes de IA listos para operar en el mundo real
              </span>
            </h1>

            <p className="hero-description">
              Construimos sistemas <strong>POS/ERP con facturación ARCA/AFIP y hardware de mostrador</strong>,{' '}
              <strong>plataformas SaaS E-Commerce Multi-Tenant (B2C &amp; B2B)</strong>,{' '}
              <strong>sistemas corporativos con CRM</strong> y{' '}
              <strong>agentes autónomos de IA en WhatsApp</strong> diseñados para escalar ventas sin
              fricción.
            </p>

            <div className="hero-cta-group">
              <a href="#projects" className="btn btn-primary">
                <Layers size={18} /> Explorar Sistemas en Producción
              </a>
              <a
                href={heroWhatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} /> Consultar por WhatsApp
              </a>
            </div>

            <div className="hero-tech-quickbar">
              <span>¿Reclutador IT o Líder Técnico?</span>
              <a href="#founder" className="hero-tech-link">
                <UserCheck size={14} /> Ver Perfil del Fundador
              </a>
              <a
                href={DEV4U_SOCIALS.cvPath}
                download="CV_Gustavo_Gines.pdf"
                className="hero-tech-link"
              >
                <Download size={14} /> Descargar CV (PDF)
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-portal-stage">
              <div className="hero-floating-chip hero-floating-chip--top">
                <div className="chip-icon">
                  <Bot size={18} />
                </div>
                <div>
                  <div className="chip-title">Agentes IA WhatsApp</div>
                  <div className="chip-sub">Audio · Visión · Tool Calling</div>
                </div>
              </div>

              <div className="hero-portal-card">
                <video
                  className="hero-brand-video"
                  src="/dev4u-particles.mp4"
                  poster="/dev4u-poster.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="Identidad animada de Dev4U — Desarrollamos para vos"
                />
              </div>

              <div className="hero-floating-chip hero-floating-chip--bottom">
                <div className="chip-icon chip-icon--brand">
                  <img
                    src="/projects/caja4u-mark.webp"
                    alt=""
                    className="brand-emblem-img"
                  />
                </div>
                <div>
                  <div className="chip-title">Caja4U POS &amp; SaaS</div>
                  <div className="chip-sub">ARCA/AFIP · C++17 OTA · 158 Tests</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verifiable Impact Metrics Bar (2025-2026) */}
        <div className="metrics-bar" aria-label="Métricas verificables de ingeniería y producción">
          {IMPACT_METRICS.map((metric) => (
            <div className="metric-card" key={metric.id}>
              <div className="metric-value">
                {metric.prefix && <span>{metric.prefix}</span>}
                {metric.value}
              </div>
              <div className="metric-label">{metric.label}</div>
              <p className="metric-detail">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
