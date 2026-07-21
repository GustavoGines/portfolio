import React, { useState } from 'react';
import { Link as LinkIcon, X as CloseIcon } from 'lucide-react';

const GithubIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const YoutubeIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
  </svg>
);

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Sistema POS & License Server",
      description: "Plataforma integral de Punto de Venta (POS) con servidor de licencias propio. Arquitectura distribuida (Backend, Frontend Desktop, Servidor de Licencias). Panel administrativo construido con Filament, gestión de stock en tiempo real y control de accesos.",
      tags: ["Laravel", "Filament", "Flutter Desktop", "MySQL", "Multi-repo"],
      github: "https://github.com/GustavoGines/pos-base-api",
      github2: "https://github.com/GustavoGines/pos-base-flutter",
      github3: "https://github.com/GustavoGines/pos-license-server",
      details: {
        problem: "Desarrollar un sistema de Punto de Venta escalable para múltiples clientes, garantizando que el acceso y uso del software estuviera controlado mediante un sistema de licencias centralizado y seguro, previniendo la piratería.",
        solution: "Se optó por una arquitectura distribuida. El backend principal y el panel de administración se construyeron con Laravel y Filament para una gestión ágil. El cliente POS fue desarrollado en Flutter Desktop para un rendimiento nativo. Finalmente, se construyó un servidor de licencias independiente que se comunica vía API para validar sesiones y expiraciones en tiempo real.",
        results: "Un ecosistema robusto (Multi-repo) que permite desplegar actualizaciones independientes y mantener el control total sobre los clientes activos y la facturación, con sincronización en tiempo real."
      },
      youtubeLink: "https://youtu.be/PRCb-ee7Lkc",
      youtubeEmbed: "https://www.youtube.com/embed/PRCb-ee7Lkc"
    },
    {
      title: "180App (Mobile & Backend API)",
      description: "Ecosistema Full Stack para aplicación móvil. Backend RESTful en Laravel 12 documentado con Swagger/OpenAPI. Integración con Firebase para notificaciones, AWS S3 para almacenamiento en la nube y Mailgun. Cliente móvil nativo en Flutter.",
      tags: ["Flutter", "Laravel 12", "Firebase", "AWS S3", "Swagger"],
      github: "https://github.com/GustavoGines/180-API",
      github2: "https://github.com/GustavoGines/180-flutter",
      details: {
        problem: "Crear el backend y la app móvil de un sistema moderno que requería alta disponibilidad, notificaciones en tiempo real y almacenamiento escalable de archivos multimedia para los usuarios.",
        solution: "Backend API RESTful puro con Laravel 12, fuertemente tipado y documentado con Swagger/OpenAPI para facilitar el trabajo del equipo móvil. Se integró Firebase Cloud Messaging para notificaciones push, y AWS S3 para el almacenamiento seguro de recursos. La app móvil se desarrolló en Flutter.",
        results: "Una API rápida, bien documentada y fácil de consumir, y una app móvil fluida con notificaciones confiables. El uso de AWS S3 redujo la carga del servidor principal."
      }
    },
    {
      title: "Plataforma E-Commerce Web",
      description: "E-commerce escalable desarrollado con Laravel 13 y Livewire 3 (Volt) para una UI altamente reactiva. Integración de pasarela de pagos con MercadoPago, exportación de reportes en Excel y autenticación social (OAuth) vía Laravel Socialite.",
      tags: ["Laravel 13", "Livewire 3", "MercadoPago", "Tailwind CSS", "OAuth"],
      link: "https://jcgelectronica.com.ar/",
      github: "https://github.com/GustavoGines/E-commerce-Web",
      details: {
        problem: "Construir una tienda en línea desde cero que no solo fuera rápida, sino que tuviera capacidades avanzadas de administración, reportes en Excel y pasarelas de pago locales sin depender de CMS pesados.",
        solution: "Se utilizó Laravel 13 junto con Livewire 3 (Volt) para obtener la interactividad de una SPA (Single Page Application) sin la complejidad de usar React/Vue en el frontend. Se integró la SDK de MercadoPago para procesar cobros de forma segura y Laravel Socialite para Login rápido con Google/Facebook.",
        results: "Un e-commerce altamente reactivo y SEO-friendly. Los administradores pueden exportar reportes de ventas complejos en Excel en segundos."
      }
    }
  ];

  const closeModal = () => {
    setSelectedProject(null);
  };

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
                
                <button 
                  className="btn btn-outline btn-sm read-more-btn"
                  onClick={() => setSelectedProject(project)}
                >
                  Ver Caso de Estudio
                </button>

                <div className="project-links mt-4">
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
                  {project.youtubeLink && (
                    <a href={project.youtubeLink} target="_blank" rel="noreferrer" title="Ver Video Demo en YouTube">
                      <YoutubeIcon size={20} />
                    </a>
                  )}
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer" title="Demo / Ver en vivo">
                      <LinkIcon size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <CloseIcon size={24} />
            </button>
            <h3 className="modal-title">{selectedProject.title}</h3>

            {selectedProject.youtubeEmbed && (
              <div className="modal-video-container">
                <iframe 
                  src={selectedProject.youtubeEmbed} 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                  allowFullScreen
                ></iframe>
              </div>
            )}
            
            <div className="modal-section">
              <h4>El Problema / Desafío</h4>
              <p>{selectedProject.details.problem}</p>
            </div>
            
            <div className="modal-section">
              <h4>La Solución / Arquitectura</h4>
              <p>{selectedProject.details.solution}</p>
            </div>
            
            <div className="modal-section">
              <h4>Resultados</h4>
              <p>{selectedProject.details.results}</p>
            </div>

            <div className="modal-footer">
              <div className="project-tags">
                {selectedProject.tags.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>
              <div className="project-links">
                  <a href={selectedProject.github} target="_blank" rel="noreferrer" title="Ver Código (Backend/API)">
                    <GithubIcon size={20} />
                  </a>
                  {selectedProject.github2 && (
                    <a href={selectedProject.github2} target="_blank" rel="noreferrer" title="Ver Código (Frontend/Cliente)">
                      <GithubIcon size={20} />
                    </a>
                  )}
                  {selectedProject.github3 && (
                    <a href={selectedProject.github3} target="_blank" rel="noreferrer" title="Ver Código (Otros / Servidor de Licencias)">
                      <GithubIcon size={20} />
                    </a>
                  )}
                  {selectedProject.youtubeLink && (
                    <a href={selectedProject.youtubeLink} target="_blank" rel="noreferrer" title="Ver Video Demo en YouTube">
                      <YoutubeIcon size={20} />
                    </a>
                  )}
                  {selectedProject.link && (
                    <a href={selectedProject.link} target="_blank" rel="noreferrer" title="Demo / Ver en vivo">
                      <LinkIcon size={20} />
                    </a>
                  )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
