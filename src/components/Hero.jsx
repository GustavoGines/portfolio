import React from 'react';
import { Download, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="about" className="hero">
      <div className="container">
        <div className="hero-content">
          <span className="hero-subtitle">Gustavo Alejandro Ginés</span>
          <h1 className="hero-title">Desarrollador Full Stack</h1>
          <p className="hero-description">
            Especializado en la creación de soluciones institucionales seguras, arquitecturas robustas 
            (PHP/Codeigniter/Laravel) y experiencias modernas (React/Node). 
            Con un enfoque en la calidad del software, bases de datos complejas y metodologías ágiles.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Ver Proyectos <ChevronRight size={18} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: '4px' }} />
            </a>
            <a href="/CV_Gustavo_Gines.pdf" download="CV_Gustavo_Gines.pdf" className="btn btn-outline">
              <Download size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} /> Descargar CV
            </a>
          </div>
        </div>
        <div className="hero-image-container">
          <img 
            src="/profile.jpg" 
            alt="Gustavo Alejandro Ginés" 
            className="hero-image"
            onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Gustavo+Gines&size=350&background=112240&color=3b82f6'; }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
