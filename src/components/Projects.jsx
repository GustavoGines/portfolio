import React from 'react';
import { Link as LinkIcon } from 'lucide-react';

const GithubIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const Projects = () => {
  const projects = [
    {
      title: "Sistema POS & License Server",
      description: "Plataforma integral de Punto de Venta (POS) con servidor de licencias propio. Arquitectura distribuida (Backend, Frontend Desktop, Servidor de Licencias). Panel administrativo construido con Filament, gestión de stock en tiempo real y control de accesos.",
      tags: ["Laravel", "Filament", "Flutter Desktop", "MySQL", "Multi-repo"],
      link: "#",
      github: "https://github.com/GustavoGines/pos-base-api",
      github2: "https://github.com/GustavoGines/pos-base-flutter",
      github3: "https://github.com/GustavoGines/pos-license-server"
    },
    {
      title: "180App (Mobile & Backend API)",
      description: "Ecosistema Full Stack para aplicación móvil. Backend RESTful en Laravel 12 documentado con Swagger/OpenAPI. Integración con Firebase para notificaciones, AWS S3 para almacenamiento en la nube y Mailgun. Cliente móvil nativo en Flutter.",
      tags: ["Flutter", "Laravel 12", "Firebase", "AWS S3", "Swagger"],
      link: "#",
      github: "https://github.com/GustavoGines/180-API",
      github2: "https://github.com/GustavoGines/180-flutter"
    },
    {
      title: "Plataforma E-Commerce Web",
      description: "E-commerce escalable desarrollado con Laravel 13 y Livewire 3 (Volt) para una UI altamente reactiva. Integración de pasarela de pagos con MercadoPago, exportación de reportes en Excel y autenticación social (OAuth) vía Laravel Socialite.",
      tags: ["Laravel 13", "Livewire 3", "MercadoPago", "Tailwind CSS", "OAuth"],
      link: "#",
      github: "https://github.com/GustavoGines/E-commerce-Web"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Casos de Estudio</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i}>{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.github} target="_blank" rel="noreferrer" title="Ver Código (Backend/API)">
                    <GithubIcon size={20} />
                  </a>
                  {project.github2 && (
                    <a href={project.github2} target="_blank" rel="noreferrer" title="Ver Código (Frontend/Cliente)">
                      <GithubIcon size={20} />
                    </a>
                  )}
                  {project.github3 && (
                    <a href={project.github3} target="_blank" rel="noreferrer" title="Ver Código (Otros / Servidor de Licencias)">
                      <GithubIcon size={20} />
                    </a>
                  )}
                  <a href={project.link} target="_blank" rel="noreferrer" title="Demo">
                    <LinkIcon size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
