import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ChevronRight, Download } from 'lucide-react';
import Dev4ULogo from './Dev4ULogo';
import { DEV4U_SOCIALS } from '../data/socials';

const NAV_ITEMS = [
  { label: 'Soluciones', href: '#services' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Arquitectura & Stack', href: '#skills' },
  { label: 'Sobre el Fundador', href: '#founder' },
  { label: 'Contacto', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth > 980) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar-inner">
        <div className="navbar-brand-group">
          <a href="#inicio" aria-label="Dev4U — Ir al inicio" onClick={closeMenu}>
            <Dev4ULogo showTagline markSize={40} />
          </a>
          <a href="#founder" className="navbar-author-pill" title="Ver perfil del fundador">
            by Gustavo Ginés
          </a>
        </div>

        <nav aria-label="Navegación principal">
          <ul className="navbar-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar-actions">
          <a href="#contact" className="btn btn-primary btn-sm">
            Solicitar Demo <ArrowRight size={15} />
          </a>
          <button
            type="button"
            className="navbar-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="dev4u-mobile-drawer"
            aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <div
            className="mobile-drawer-backdrop"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <nav
            id="dev4u-mobile-drawer"
            className="mobile-drawer"
            aria-label="Menú móvil"
          >
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={closeMenu}>
                    <span>{item.label}</span>
                    <ChevronRight size={17} />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-drawer-ctas">
              <a href="#contact" className="btn btn-primary" onClick={closeMenu}>
                Hablemos / Solicitar Demo <ArrowRight size={17} />
              </a>
              <a
                href={DEV4U_SOCIALS.cvPath}
                download="CV_Gustavo_Gines.pdf"
                className="btn btn-secondary btn-sm"
                onClick={closeMenu}
              >
                <Download size={16} /> Descargar CV Técnico (PDF)
              </a>
            </div>
          </nav>
        </>
      )}
    </header>
  );
};

export default Navbar;
