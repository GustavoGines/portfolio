import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Founder from './components/Founder';
import Contact from './components/Contact';
import Dev4ULogo from './components/Dev4ULogo';
import { BRAND_INFO, DEV4U_SOCIALS, buildWhatsAppLink } from './data/socials';

function App() {
  const [selectedService, setSelectedService] = useState('');

  const floatingWhatsAppHref = buildWhatsAppLink(
    '¡Hola Dev4U! 👋 Vengo desde dev4u.com.ar y quiero consultar por una solución de software.'
  );

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services onSelectService={setSelectedService} />
        <Projects onSelectService={setSelectedService} />
        <Skills />
        <Founder />
        <Contact selectedService={selectedService} />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Dev4ULogo showTagline markSize={40} />
              <p className="footer-brand-desc">
                {BRAND_INFO.legalTagline}. Sistemas POS/ERP con facturación ARCA/AFIP, plataformas
                SaaS E-Commerce Multi-Tenant y Agentes Autónomos de IA en producción.
              </p>
            </div>

            <div className="footer-col">
              <h4>Secciones</h4>
              <ul className="footer-links">
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#services">Soluciones</a></li>
                <li><a href="#projects">Sistemas en Producción</a></li>
                <li><a href="#skills">Arquitectura &amp; Stack</a></li>
                <li><a href="#founder">Sobre el Fundador</a></li>
                <li><a href="#contact">Contacto</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Líneas de Producto</h4>
              <ul className="footer-links">
                <li><a href="#services">Caja4U POS &amp; ERP Comercial</a></li>
                <li><a href="#services">SaaS E-Commerce B2C &amp; B2B</a></li>
                <li><a href="#services">Agentes IA para WhatsApp</a></li>
                <li><a href="#services">Plataformas Web, CMS &amp; CRM</a></li>
                <li>
                  <a href={DEV4U_SOCIALS.cvPath} download="CV_Gustavo_Gines.pdf">
                    Descargar CV Ingenieril (PDF)
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Canales Oficiales</h4>
              <ul className="footer-links">
                <li>
                  <a href={floatingWhatsAppHref} target="_blank" rel="noreferrer">
                    WhatsApp: {DEV4U_SOCIALS.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${DEV4U_SOCIALS.corporateEmail}`}>
                    {DEV4U_SOCIALS.corporateEmail}
                  </a>
                </li>
                <li>
                  <a href={DEV4U_SOCIALS.instagramUrl} target="_blank" rel="noreferrer">
                    Instagram: {DEV4U_SOCIALS.instagramHandle}
                  </a>
                </li>
                <li>
                  <a href={DEV4U_SOCIALS.youtubeUrl} target="_blank" rel="noreferrer">
                    YouTube: {DEV4U_SOCIALS.youtubeHandle}
                  </a>
                </li>
                <li>
                  <a href={DEV4U_SOCIALS.facebookUrl} target="_blank" rel="noreferrer">
                    Facebook: Dev4U Software
                  </a>
                </li>
                <li>
                  <a href={DEV4U_SOCIALS.githubUrl} target="_blank" rel="noreferrer">
                    GitHub: {DEV4U_SOCIALS.githubHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              &copy; 2026 <strong>Dev4U</strong> &middot; Software a medida &amp; IA (
              <a href={BRAND_INFO.domain}>{BRAND_INFO.domainHost}</a>) &mdash; Desarrollado por{' '}
              <strong>{BRAND_INFO.founderName}</strong> ({BRAND_INFO.location}).
            </p>
            <p>Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <a
        href={floatingWhatsAppHref}
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        aria-label="Contactar a Dev4U por WhatsApp"
      >
        <MessageCircle size={20} />
        <span>Hablemos por WhatsApp</span>
      </a>
    </>
  );
}

export default App;
