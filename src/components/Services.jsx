import React from 'react';
import {
  MonitorSmartphone,
  ShoppingBag,
  Bot,
  LayoutGrid,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { SOLUTIONS_LIST } from '../data/services';

const ICON_MAP = {
  pos: MonitorSmartphone,
  ecommerce: ShoppingBag,
  ai: Bot,
  platform: LayoutGrid,
};

const Services = ({ onSelectService }) => {
  const handleQuoteClick = (selectOption) => {
    if (onSelectService) {
      onSelectService(selectOption);
    }
  };

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Sparkles size={14} /> Soluciones &amp; Líneas de Producto
          </span>
          <h2 className="section-title">
            Software comercial llave en mano e{' '}
            <span className="text-gradient">ingeniería a medida para tu empresa</span>
          </h2>
          <p className="section-subtitle">
            Cuatro líneas tecnológicas probadas en clientes reales: desde facturación fiscal y
            control físico de mostrador hasta comercio electrónico Multi-Tenant y automatización
            con Inteligencia Artificial.
          </p>
        </div>

        <div className="solutions-grid">
          {SOLUTIONS_LIST.map((item, idx) => {
            const IconComponent = ICON_MAP[item.iconKey] || LayoutGrid;
            return (
              <article className="solution-card" key={item.id}>
                <span className="solution-ribbon">{item.ribbon}</span>

                <div className="solution-header">
                  <div
                    className={`service-icon-box ${
                      item.brandVideo
                        ? 'service-icon-box--video'
                        : item.brandIcon
                          ? 'service-icon-box--brand'
                          : ''
                    }`}
                  >
                    {item.brandVideo ? (
                      <video
                        src={item.brandVideo}
                        poster={item.brandPoster}
                        className="brand-emblem-video"
                        autoPlay
                        loop
                        muted
                        playsInline
                        aria-hidden="true"
                      />
                    ) : item.brandIcon ? (
                      <img
                        src={item.brandIcon}
                        alt=""
                        className="brand-emblem-img"
                        loading="lazy"
                      />
                    ) : (
                      <IconComponent size={24} />
                    )}
                  </div>
                  <h3>{item.title}</h3>
                </div>

                <p className="solution-desc">{item.description}</p>

                <ul className="feature-checklist">
                  {item.features.map((feat) => (
                    <li key={feat}>
                      <CheckCircle2 size={16} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="solution-card-footer">
                  <div className="service-card-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className={`btn btn-sm ${idx === 0 ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => handleQuoteClick(item.selectOption)}
                  >
                    {item.ctaLabel} <ArrowRight size={15} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
