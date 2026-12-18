import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  X,
  ArrowRight,
  Eye,
  FolderGit2,
  Lock,
  Play,
  Images,
  Bot,
  Mic,
  CheckCircle2,
} from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS_DATA } from '../data/projects';

const GithubSvg = ({ size = 15 }) => (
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

const YoutubeSvg = ({ size = 15 }) => (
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
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const Projects = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.filterCategory === activeCategory);

  const openProjectModal = (project) => {
    setActiveVideoIndex(0);
    setActiveImageIndex(0);
    setSelectedProject(project);
  };

  useEffect(() => {
    if (!selectedProject) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const handleRequestSimilar = (quoteOption) => {
    setSelectedProject(null);
    if (onSelectService) {
      onSelectService(quoteOption);
    }
  };

  const renderLinkIcon = (kind) => {
    if (kind === 'github') return <GithubSvg size={15} />;
    if (kind === 'youtube') return <YoutubeSvg size={15} />;
    return <ExternalLink size={15} />;
  };

  const currentVideo =
    selectedProject?.videos?.length > 0
      ? selectedProject.videos[activeVideoIndex] || selectedProject.videos[0]
      : null;

  const currentGalleryImage =
    selectedProject?.gallery?.length > 0
      ? selectedProject.gallery[activeImageIndex] || selectedProject.gallery[0]
      : null;

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderGit2 size={14} /> Casos de Estudio · Sistemas en Producción
          </span>
          <h2 className="section-title">
            Arquitecturas reales operando en{' '}
            <span className="text-gradient">comercios, empresas y la nube</span>
          </h2>
          <p className="section-subtitle">
            Capturas reales, demos en video del canal oficial de Dev4U y desglose técnico de los 4
            ecosistemas productivos construidos.
          </p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filtrar sistemas por categoría">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-tab ${activeCategory === category ? 'filter-tab--active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.id}>
              {project.previewImage ? (
                <div
                  className="project-screenshot-header"
                  onClick={() => openProjectModal(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProjectModal(project);
                    }
                  }}
                  aria-label={`Abrir vista detallada y video de ${project.title}`}
                >
                  <div className="preview-topbar preview-topbar--overlay">
                    <span className="preview-category-badge">{project.filterCategory}</span>
                    <span className="preview-status-badge">{project.statusBadge}</span>
                  </div>

                  <div className="screenshot-browser-frame">
                    <div className="preview-window-dots">
                      <div className="preview-dots-left">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="preview-window-url">{project.windowTitle}</span>
                    </div>
                    <div className="screenshot-img-wrap">
                      <img
                        src={project.previewImage}
                        alt={project.previewAlt}
                        className="screenshot-img"
                        loading="lazy"
                      />
                      {project.videos?.length > 0 && (
                        <span className="screenshot-play-pill">
                          <Play size={13} fill="currentColor" />
                          <span>
                            {project.videos.length > 1
                              ? `${project.videos.length} Videos Demo`
                              : 'Ver Video Demo'}
                          </span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className={`project-preview project-preview--${project.previewTheme}`}
                  onClick={() => openProjectModal(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProjectModal(project);
                    }
                  }}
                  aria-label={`Abrir arquitectura de ${project.title}`}
                >
                  <div className="preview-topbar">
                    <span className="preview-category-badge">{project.filterCategory}</span>
                    <span className="preview-status-badge">{project.statusBadge}</span>
                  </div>

                  <div className="preview-window preview-window--ai-chat" aria-hidden="true">
                    <div className="preview-window-dots">
                      <div className="preview-dots-left">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="preview-window-url">{project.windowTitle}</span>
                    </div>

                    <div className="ai-chat-sim">
                      <div className="ai-chat-bubble ai-chat-bubble--user">
                        <Mic size={13} />
                        <span>Audio (0:14) + foto de torta para 30 personas...</span>
                      </div>
                      <div className="ai-chat-bubble ai-chat-bubble--agent">
                        <Bot size={14} />
                        <span>
                          <CheckCircle2 size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                          180IA: Presupuesto calculado + pedido registrado en 180App
                        </span>
                      </div>
                    </div>

                    <div className="preview-metrics-row">
                      {project.previewStats.map((stat) => (
                        <div className="preview-mini-box" key={stat.label}>
                          <span className="preview-mini-label">{stat.label}</span>
                          <span className="preview-mini-val">{stat.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.summary}</p>

                <div className="project-highlights">
                  {project.highlights.map((item) => (
                    <span className="project-highlight-pill" key={item}>
                      ✦ {item}
                    </span>
                  ))}
                </div>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%' }}
                    onClick={() => openProjectModal(project)}
                  >
                    <Eye size={16} />
                    <span>
                      {project.videos?.length > 0
                        ? 'Ver Demo en Video, Capturas & Arquitectura'
                        : 'Ver Arquitectura & Caso de Estudio'}
                    </span>
                  </button>

                  <div className="project-links-row">
                    {project.links.map((lnk) => (
                      <a
                        key={lnk.url}
                        href={lnk.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`project-link-chip ${lnk.featured ? 'project-link-chip--live' : ''}`}
                      >
                        {renderLinkIcon(lnk.kind)}
                        <span>{lnk.label}</span>
                      </a>
                    ))}

                    {project.privateBadges.map((badgeText) => (
                      <span
                        key={badgeText}
                        className="private-repo-badge"
                        title="Código protegido por propiedad comercial o acuerdo de confidencialidad con cliente"
                      >
                        <Lock size={12} aria-hidden="true" />
                        <span>{badgeText}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Architecture, Video & Screenshots Modal */}
      {selectedProject && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-sticky-head">
              <div>
                <span className="modal-eyebrow">{selectedProject.categoryLabel}</span>
                <h3 id="case-study-modal-title" className="modal-title">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar caso de estudio"
              >
                <X size={20} />
              </button>
            </div>

            {/* Official @Dev4U.software YouTube Video Player + Switcher */}
            {currentVideo && (
              <div className="modal-media-block">
                {selectedProject.videos.length > 1 && (
                  <div className="modal-video-tabs" role="tablist" aria-label="Seleccionar video demo">
                    {selectedProject.videos.map((vid, idx) => (
                      <button
                        key={vid.id}
                        type="button"
                        role="tab"
                        aria-selected={activeVideoIndex === idx}
                        className={`modal-video-tab ${activeVideoIndex === idx ? 'modal-video-tab--active' : ''}`}
                        onClick={() => setActiveVideoIndex(idx)}
                      >
                        <Play size={13} fill="currentColor" />
                        <span>{vid.tabLabel}</span>
                      </button>
                    ))}
                  </div>
                )}

                <div className="modal-video-container">
                  <iframe
                    key={currentVideo.id}
                    src={currentVideo.embedUrl}
                    title={currentVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Real System Screenshots Gallery */}
            {currentGalleryImage && (
              <div className="modal-gallery-block">
                <div className="modal-gallery-header">
                  <span className="modal-gallery-label">
                    <Images size={15} /> Capturas Reales del Sistema
                  </span>
                  {selectedProject.gallery.length > 1 && (
                    <div className="modal-gallery-thumbs">
                      {selectedProject.gallery.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          className={`modal-thumb-btn ${activeImageIndex === idx ? 'modal-thumb-btn--active' : ''}`}
                          onClick={() => setActiveImageIndex(idx)}
                          aria-label={`Ver captura ${idx + 1}: ${img.caption}`}
                        >
                          Captura {idx + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <figure className="modal-gallery-figure">
                  <img
                    src={currentGalleryImage.src}
                    alt={currentGalleryImage.caption}
                    className="modal-gallery-img"
                    loading="lazy"
                  />
                  <figcaption className="modal-gallery-caption">
                    {currentGalleryImage.caption}
                  </figcaption>
                </figure>
              </div>
            )}

            <div className="modal-sections-grid">
              <div className="modal-section">
                <h4>1. Desafío de Negocio</h4>
                <p>{selectedProject.caseStudy.challenge}</p>
              </div>

              <div className="modal-section">
                <h4>2. Arquitectura &amp; Ingeniería en Producción</h4>
                <div className="modal-arch-list">
                  {selectedProject.caseStudy.architectureBlocks.map((block) => (
                    <div className="modal-arch-item" key={block.heading}>
                      <strong>{block.heading}</strong>
                      <p>{block.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h4>3. Hitos &amp; Resultados</h4>
                <p>{selectedProject.caseStudy.results}</p>
              </div>
            </div>

            <div className="modal-footer">
              <div className="project-links-row">
                {selectedProject.links.map((lnk) => (
                  <a
                    key={lnk.url}
                    href={lnk.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`project-link-chip ${lnk.featured ? 'project-link-chip--live' : ''}`}
                  >
                    {renderLinkIcon(lnk.kind)}
                    <span>{lnk.label}</span>
                  </a>
                ))}
                {selectedProject.privateBadges.map((badgeText) => (
                  <span key={badgeText} className="private-repo-badge">
                    <Lock size={12} aria-hidden="true" />
                    <span>{badgeText}</span>
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="btn btn-primary btn-sm"
                onClick={() => handleRequestSimilar(selectedProject.quoteOption)}
              >
                Solicitar solución similar <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
