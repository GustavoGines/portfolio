import React from 'react';
import { Server, MonitorSmartphone, Cpu, ShieldCheck, Workflow } from 'lucide-react';
import { ENGINEERING_PILLARS, DELIVERY_PROCESS } from '../data/skills';

const ICON_MAP = {
  server: Server,
  devices: MonitorSmartphone,
  cpu: Cpu,
  shield: ShieldCheck,
};

const Skills = () => {
  return (
    <section id="skills" className="process-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Cpu size={14} /> Arquitectura &amp; Stack Tecnológico
          </span>
          <h2 className="section-title">
            Tecnología dominada en{' '}
            <span className="text-gradient">entornos reales de producción</span>
          </h2>
          <p className="section-subtitle">
            Stack moderno enfocado en confiabilidad transaccional, aislamiento Multi-Tenant,
            integración directa con hardware comercial, seguridad criptográfica y pruebas
            automatizadas en CI/CD.
          </p>
        </div>

        <div className="stack-grid">
          {ENGINEERING_PILLARS.map((pillar) => {
            const IconComponent = ICON_MAP[pillar.iconKey] || Server;
            return (
              <article className="stack-card" key={pillar.id}>
                <div className="stack-card-head">
                  <div className="chip-icon">
                    <IconComponent size={20} />
                  </div>
                  <h3>{pillar.title}</h3>
                </div>
                <ul className="stack-list">
                  {pillar.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="section-header" style={{ marginBottom: '2.25rem' }}>
          <span className="section-eyebrow">
            <Workflow size={14} /> Metodología Dev4U
          </span>
          <h3 className="section-title" style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.05rem)' }}>
            De la idea o Figma a producción sin improvisaciones
          </h3>
        </div>

        <div className="process-grid">
          {DELIVERY_PROCESS.map((item) => (
            <article className="process-step" key={item.step}>
              <span className="process-number">{item.step}</span>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
