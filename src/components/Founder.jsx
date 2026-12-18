import React from 'react';
import { GraduationCap, Download, Award } from 'lucide-react';
import { BRAND_INFO, DEV4U_SOCIALS } from '../data/socials';

const GithubSvg = ({ size = 17 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinSvg = ({ size = 17 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Founder = () => {
  return (
    <section id="founder" className="founder-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Award size={14} /> Sobre el Fundador &amp; Lead Engineer
          </span>
          <h2 className="section-title">
            Doble perspectiva:{' '}
            <span className="text-gradient">negocio comercial real + ingeniería Full Stack</span>
          </h2>
          <p className="section-subtitle">
            Detrás de cada arquitectura de Dev4U hay liderazgo técnico directo, estándares estrictos
            de calidad y experiencia real operando un comercio propio día a día.
          </p>
        </div>

        <div className="founder-card">
          <div className="founder-photo-col">
            <div className="founder-photo-frame">
              <img
                src="/profile.jpg"
                alt={`${BRAND_INFO.founderName} — Fundador de Dev4U`}
                className="founder-photo"
                loading="lazy"
              />
            </div>
            <span className="founder-credential">
              <GraduationCap
                size={14}
                style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '5px' }}
              />
              Téc. Univ. en Programación · UTN
            </span>
          </div>

          <div className="founder-info">
            <h3>{BRAND_INFO.founderName}</h3>
            <p className="founder-role">
              {BRAND_INFO.founderDegree} &amp; Fundador de Dev4U
            </p>

            <p className="founder-bio">
              Combina años de experiencia real gestionando operaciones comerciales propias (
              <strong>180° Pastelería</strong> desde 2021) con ingeniería de software Full Stack
              rigurosa formada en la <strong>Universidad Tecnológica Nacional (UTN)</strong>.
            </p>
            <p className="founder-bio">
              Esa doble perspectiva —entender el mostrador, los costos y la urgencia del cliente
              tanto como la arquitectura interna del código— le permite diseñar sistemas que no
              quedan en prototipos: <strong>facturan ante ARCA/AFIP</strong>,{' '}
              <strong>controlan hardware físico en mostrador</strong>,{' '}
              <strong>escalan en esquemas SaaS Multi-Tenant</strong> verificados con +158 tests
              automatizados y <strong>automatizan ventas reales con Inteligencia Artificial</strong>.
            </p>

            <div className="founder-pillars">
              <div className="founder-pillar">
                <strong>Para Empresas &amp; PyMEs</strong>
                <span>
                  Trato directo con quien diseña tu sistema, entregas ágiles y soluciones pensadas
                  para generar retorno comercial.
                </span>
              </div>
              <div className="founder-pillar">
                <strong>Para Equipos de Ingeniería &amp; CTOs</strong>
                <span>
                  +1.550 contribuciones anuales, CI/CD, PHPStan, PHPUnit 12, C++17 OTA, seguridad
                  Ed25519 y arquitectura limpia.
                </span>
              </div>
            </div>

            <div className="founder-links">
              <a
                href={DEV4U_SOCIALS.cvPath}
                download="CV_Gustavo_Gines.pdf"
                className="btn btn-primary btn-sm"
              >
                <Download size={16} /> Descargar CV (PDF)
              </a>
              <a
                href={DEV4U_SOCIALS.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <GithubSvg size={16} /> GitHub ({DEV4U_SOCIALS.githubHandle})
              </a>
              <a
                href={DEV4U_SOCIALS.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <LinkedinSvg size={16} /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founder;
