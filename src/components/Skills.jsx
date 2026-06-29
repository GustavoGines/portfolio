import React from 'react';
import { Database, Server, Layout, Settings } from 'lucide-react';

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Habilidades Técnicas</h2>
        <div className="skills-grid">
          
          <div className="skill-category">
            <h3><Server size={24} color="var(--accent-color)" /> Backend & Arquitectura</h3>
            <ul>
              <li>PHP 8+ / Laravel 12 / Codeigniter</li>
              <li>NodeJs / Express / WebSockets</li>
              <li>APIs RESTful & SOAP</li>
              <li>Integraciones Cloud (AWS S3, Firebase)</li>
            </ul>
          </div>

          <div className="skill-category">
            <h3><Layout size={24} color="var(--accent-color)" /> Frontend & Móvil</h3>
            <ul>
              <li>React / Vite / JSX</li>
              <li>Flutter (Mobile & Windows Desktop)</li>
              <li>Tailwind CSS / Bootstrap / CSS3</li>
              <li>Estado & Formularios (Zod, Hook Form)</li>
              <li>Gráficos (Recharts) & UI Moderna</li>
            </ul>
          </div>

          <div className="skill-category">
            <h3><Database size={24} color="var(--accent-color)" /> Bases de Datos</h3>
            <ul>
              <li>MySQL / MariaDB / SQL (DML)</li>
              <li>Doctrine / Eloquent ORM</li>
              <li>MongoDB (Deseado)</li>
              <li>Diseño de Modelos Relacionales</li>
            </ul>
          </div>

          <div className="skill-category">
            <h3><Settings size={24} color="var(--accent-color)" /> Herramientas & DevOps</h3>
            <ul>
              <li>Git / GitHub / GitFlow</li>
              <li>Scrum & Metodologías Ágiles</li>
              <li>CI/CD / Docker</li>
              <li>Swagger (OpenAPI)</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
