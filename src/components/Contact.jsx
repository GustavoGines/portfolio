import React, { useState, useEffect, useRef } from 'react';
import {
  MessageCircle,
  Mail,
  MapPin,
  Copy,
  Check,
  CheckCircle2,
  Send,
  Download,
  Briefcase,
} from 'lucide-react';
import { BRAND_INFO, DEV4U_SOCIALS, buildWhatsAppLink } from '../data/socials';
import { QUOTE_SERVICE_OPTIONS } from '../data/services';

const InstagramSvg = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const YoutubeSvg = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const FacebookSvg = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const GithubSvg = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinSvg = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Contact = ({ selectedService }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(QUOTE_SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState('');
  const [copiedTarget, setCopiedTarget] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    if (selectedService && QUOTE_SERVICE_OPTIONS.includes(selectedService)) {
      setService(selectedService);
    }
  }, [selectedService]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const buildBrief = () => {
    const lines = [
      '¡Hola equipo de Dev4U! 👋',
      name.trim()
        ? `Soy *${name.trim()}*${company.trim() ? ` (${company.trim()})` : ''}.`
        : company.trim()
          ? `Les escribo desde *${company.trim()}*.`
          : '',
      `Quiero consultar por: *${service}*.`,
      details.trim() ? `\nResumen del proyecto:\n${details.trim()}` : '',
    ].filter(Boolean);

    return lines.join('\n');
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const url = buildWhatsAppLink(buildBrief());
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyEmail = async (emailValue, targetKey) => {
    try {
      await navigator.clipboard.writeText(emailValue);
      setCopiedTarget(targetKey);
      setToastMessage(`Email copiado: ${emailValue}`);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCopiedTarget('');
        setToastMessage('');
      }, 2600);
    } catch {
      window.location.href = `mailto:${emailValue}`;
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <MessageCircle size={14} /> Contacto Directo · dev4u.com.ar
          </span>
          <h2 className="section-title">
            Conectemos según{' '}
            <span className="text-gradient">lo que necesites construir o sumar</span>
          </h2>
          <p className="section-subtitle">
            Elegí el camino directo para cotizar una solución comercial llave en mano con Dev4U o
            para contactar a Gustavo Ginés por oportunidades de ingeniería Full Stack.
          </p>
        </div>

        <div className="contact-dual-grid">
          {/* PATH 1: Empresas, Comercios & PyMEs */}
          <div className="contact-card contact-card--commercial">
            <span className="contact-card-tag">Para Empresas, Comercios &amp; PyMEs</span>
            <h3>¿Necesitás un sistema, tienda online o agente de IA para tu negocio?</h3>
            <p className="contact-lead">
              Seleccioná la línea de interés y envianos tu consulta prearmada directo al WhatsApp
              comercial de Dev4U ({DEV4U_SOCIALS.whatsappDisplay}).
            </p>

            <form className="quote-form" onSubmit={handleWhatsAppSubmit}>
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="quote-name">Nombre</label>
                  <input
                    id="quote-name"
                    type="text"
                    className="form-control"
                    placeholder="Ej. Martín Gómez"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="quote-company">Comercio / Empresa</label>
                  <input
                    id="quote-company"
                    type="text"
                    className="form-control"
                    placeholder="Ej. Distribuidora / Concesionaria"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="quote-service">Solución de interés</label>
                <select
                  id="quote-service"
                  className="form-control"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  {QUOTE_SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="quote-details">Detalles opcionales</label>
                <textarea
                  id="quote-details"
                  className="form-control"
                  placeholder="Contanos brevemente tu rubro, cantidad de cajas/sucursales o qué proceso querés automatizar..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <Send size={16} /> Consultar por WhatsApp
                </button>
              </div>
            </form>

            <div className="contact-card-bottom">
              <p className="social-row-title">Canales &amp; Redes Oficiales Dev4U</p>
              <div className="social-pills">
                <a
                  href={DEV4U_SOCIALS.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                >
                  <InstagramSvg size={16} />
                  <span>{DEV4U_SOCIALS.instagramHandle}</span>
                </a>
                <a
                  href={DEV4U_SOCIALS.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                >
                  <YoutubeSvg size={16} />
                  <span>YouTube</span>
                </a>
                <a
                  href={DEV4U_SOCIALS.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                >
                  <FacebookSvg size={16} />
                  <span>Facebook</span>
                </a>
                <button
                  type="button"
                  className="social-pill"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleCopyEmail(DEV4U_SOCIALS.corporateEmail, 'corp')}
                  aria-label="Copiar correo corporativo de Dev4U"
                >
                  {copiedTarget === 'corp' ? <Check size={15} /> : <Mail size={15} />}
                  <span>{DEV4U_SOCIALS.corporateEmail}</span>
                </button>
              </div>
            </div>
          </div>

          {/* PATH 2: Reclutadores IT, CTOs & Líderes Técnicos */}
          <div className="contact-card">
            <span className="contact-card-tag">
              <Briefcase size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '5px' }} />
              Para Reclutadores IT &amp; Líderes Técnicos
            </span>
            <h3>¿Buscás incorporar un Desarrollador Full Stack a tu equipo?</h3>
            <p className="contact-lead">
              Si llegaste desde el QR del CV o LinkedIn de <strong>{BRAND_INFO.founderName}</strong>,
              acá tenés acceso inmediato a su perfil técnico, repositorios verificados y contacto
              directo.
            </p>

            <div className="contact-channels">
              <div className="channel-item">
                <a href={`mailto:${DEV4U_SOCIALS.founderDirectEmail}`} className="channel-left">
                  <div className="channel-icon">
                    <Mail size={19} />
                  </div>
                  <div>
                    <span className="channel-label">Email Directo (Respuesta Inmediata)</span>
                    <span className="channel-value">{DEV4U_SOCIALS.founderDirectEmail}</span>
                  </div>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopyEmail(DEV4U_SOCIALS.founderDirectEmail, 'direct')}
                  aria-label="Copiar email directo de Gustavo Ginés"
                >
                  {copiedTarget === 'direct' ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedTarget === 'direct' ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>

              <div className="channel-item">
                <a href={`mailto:${DEV4U_SOCIALS.corporateEmail}`} className="channel-left">
                  <div className="channel-icon">
                    <Mail size={19} />
                  </div>
                  <div>
                    <span className="channel-label">Email Institucional Dev4U</span>
                    <span className="channel-value">{DEV4U_SOCIALS.corporateEmail}</span>
                  </div>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={() => handleCopyEmail(DEV4U_SOCIALS.corporateEmail, 'corp-card')}
                  aria-label="Copiar email institucional de Dev4U"
                >
                  {copiedTarget === 'corp-card' ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedTarget === 'corp-card' ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>

              <a
                href={DEV4U_SOCIALS.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="channel-item"
              >
                <div className="channel-left">
                  <div className="channel-icon">
                    <LinkedinSvg size={18} />
                  </div>
                  <div>
                    <span className="channel-label">Perfil Profesional</span>
                    <span className="channel-value">linkedin.com/in/gustavo-alejandro-gines</span>
                  </div>
                </div>
                <span className="copy-btn">Abrir</span>
              </a>

              <div className="channel-item">
                <div className="channel-left">
                  <div className="channel-icon">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <span className="channel-label">Modalidad &amp; Ubicación</span>
                    <span className="channel-value">Formosa, AR · Remoto AR/LATAM o Presencial</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-card-bottom">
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
                  <GithubSvg size={16} /> Ver GitHub ({DEV4U_SOCIALS.githubHandle})
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Copy Confirmation Toast */}
      {toastMessage && (
        <div className="toast-notification" role="status" aria-live="polite">
          <CheckCircle2 size={18} />
          <span>{toastMessage}</span>
        </div>
      )}
    </section>
  );
};

export default Contact;
