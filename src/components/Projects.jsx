import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ExternalLink,
  X,
  ArrowRight,
  Eye,
  FolderGit2,
  Lock,
  Play,
  Pause,
  Images,
  Bot,
  Mic,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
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

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
};

/* Exterior Card Screenshot Header with Smooth Auto-Carousel */
const ProjectCardCarousel = ({
  project,
  cardIndex,
  sectionVisible,
  reducedMotion,
  onOpenModal,
}) => {
  const slides = useMemo(
    () =>
      project.gallery?.length > 0
        ? project.gallery
        : [{ src: project.previewImage, label: project.windowTitle, caption: project.previewAlt }],
    [project.gallery, project.previewImage, project.windowTitle, project.previewAlt]
  );

  const [slideIdx, setSlideIdx] = useState(0);
  const [loadedIndices, setLoadedIndices] = useState(() => new Set([0]));
  const [hovered, setHovered] = useState(false);

  // Preload next slide seamlessly so crossfade never flickers
  useEffect(() => {
    if (slides.length <= 1 || !sectionVisible) return;
    const nextIdx = (slideIdx + 1) % slides.length;
    const img = new Image();
    img.src = slides[nextIdx].src;
    img.onload = () => {
      setLoadedIndices((prev) => {
        if (prev.has(nextIdx)) return prev;
        const copy = new Set(prev);
        copy.add(nextIdx);
        return copy;
      });
    };
  }, [slideIdx, slides, sectionVisible]);

  // Automatic rotation when visible, not hovered, and motion allowed
  useEffect(() => {
    if (slides.length <= 1 || !sectionVisible || hovered || reducedMotion) {
      return undefined;
    }
    const intervalMs = 3700 + (cardIndex % 3) * 450;
    const id = setInterval(() => {
      setSlideIdx((prev) => {
        const next = (prev + 1) % slides.length;
        setLoadedIndices((s) => {
          if (s.has(next)) return s;
          const copy = new Set(s);
          copy.add(next);
          return copy;
        });
        return next;
      });
    }, intervalMs);

    return () => clearInterval(id);
  }, [slides.length, sectionVisible, hovered, reducedMotion, cardIndex]);

  const activeSlide = slides[slideIdx] || slides[0];
  const hasVideo = project.videos?.length > 0;

  const handleDotClick = (e, idx) => {
    e.stopPropagation();
    setLoadedIndices((prev) => {
      const copy = new Set(prev);
      copy.add(idx);
      return copy;
    });
    setSlideIdx(idx);
  };

  return (
    <div
      className="project-screenshot-header"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpenModal(project, slideIdx)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenModal(project, slideIdx);
        }
      }}
      aria-label={`Abrir galería y arquitectura de ${project.title}`}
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
          <span className="preview-window-url">
            {slides.length > 1 && activeSlide.label
              ? `${project.windowTitle.split('·')[0].trim()} · ${activeSlide.label}`
              : project.windowTitle}
          </span>
        </div>

        <div className="screenshot-img-wrap">
          {slides.map((slide, idx) => {
            if (!loadedIndices.has(idx) && idx !== slideIdx) return null;
            const isCurrent = idx === slideIdx;
            if (slide.videoSrc) {
              return (
                <div
                  key={slide.videoSrc}
                  className={`screenshot-video-slide screenshot-img--slide ${isCurrent ? 'is-active' : ''}`}
                >
                  <video
                    src={slide.videoSrc}
                    poster={slide.src}
                    className="screenshot-brand-video"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </div>
              );
            }
            return (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.caption || project.previewAlt}
                className={`screenshot-img screenshot-img--slide ${isCurrent ? 'is-active' : ''}`}
                loading={idx === 0 ? 'lazy' : 'eager'}
              />
            );
          })}

          {slides.length > 1 && (
            <div className="card-carousel-dots" aria-hidden="true">
              {slides.map((s, idx) => (
                <span
                  key={s.src}
                  className={`card-carousel-dot ${idx === slideIdx ? 'is-active' : ''}`}
                  onClick={(e) => handleDotClick(e, idx)}
                />
              ))}
            </div>
          )}

          {hasVideo ? (
            <span className="screenshot-play-pill">
              <Play size={13} fill="currentColor" />
              <span>
                {project.videos.length > 1
                  ? `${project.videos.length} Videos Demo`
                  : 'Ver Video Demo'}
              </span>
            </span>
          ) : slides.length > 1 ? (
            <span className="screenshot-play-pill">
              <Images size={13} />
              <span>
                {slideIdx + 1}/{slides.length} Capturas
              </span>
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
};

const Projects = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [modalAutoPlay, setModalAutoPlay] = useState(true);
  const [modalImageHovered, setModalImageHovered] = useState(false);
  const [sectionVisible, setSectionVisible] = useState(false);

  const sectionRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSectionVisible(true);
      return undefined;
    }
    const obs = new IntersectionObserver(
      ([entry]) => setSectionVisible(entry.isIntersecting),
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const filteredProjects =
    activeCategory === 'Todos'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.filterCategory === activeCategory);

  const openProjectModal = (project, initialSlide = 0) => {
    setActiveVideoIndex(0);
    setActiveImageIndex(initialSlide);
    setModalAutoPlay(!reducedMotion);
    setModalImageHovered(false);
    setSelectedProject(project);
  };

  useEffect(() => {
    if (!selectedProject) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowRight' && selectedProject.gallery?.length > 1) {
        setActiveImageIndex((prev) => (prev + 1) % selectedProject.gallery.length);
      } else if (e.key === 'ArrowLeft' && selectedProject.gallery?.length > 1) {
        setActiveImageIndex(
          (prev) => (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const galleryList = selectedProject?.gallery || [];

  // Modal internal auto-carousel
  useEffect(() => {
    if (
      !selectedProject ||
      galleryList.length <= 1 ||
      !modalAutoPlay ||
      modalImageHovered ||
      reducedMotion
    ) {
      return undefined;
    }
    const timer = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % galleryList.length);
    }, 4200);

    return () => clearInterval(timer);
  }, [selectedProject, galleryList.length, modalAutoPlay, modalImageHovered, reducedMotion, activeImageIndex]);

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
    galleryList.length > 0
      ? galleryList[activeImageIndex] || galleryList[0]
      : null;

  const stepGallery = (delta) => {
    if (galleryList.length <= 1) return;
    setActiveImageIndex((prev) => (prev + delta + galleryList.length) % galleryList.length);
  };

  return (
    <section id="projects" className="projects-section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FolderGit2 size={14} /> Casos de Estudio · Sistemas Desarrollados
          </span>
          <h2 className="section-title">
            Arquitecturas reales operando en{' '}
            <span className="text-gradient">comercios, empresas y la nube</span>
          </h2>
          <p className="section-subtitle">
            Capturas reales con recorrido automático, demos en video del canal oficial de Dev4U y
            desglose técnico de los 5 ecosistemas comerciales construidos.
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
          {filteredProjects.map((project, cardIndex) => {
            const isWideCard = activeCategory === 'Todos' && project.featuredWide;
            const hasVideo = project.videos?.length > 0;
            const galleryCount = project.gallery?.length || 0;

            return (
              <article
                className={`project-card ${isWideCard ? 'project-card--wide' : ''}`}
                key={project.id}
              >
                {project.previewImage ? (
                  <ProjectCardCarousel
                    project={project}
                    cardIndex={cardIndex}
                    sectionVisible={sectionVisible}
                    reducedMotion={reducedMotion}
                    onOpenModal={openProjectModal}
                  />
                ) : (
                  <div
                    className={`project-preview project-preview--${project.previewTheme}`}
                    onClick={() => openProjectModal(project, 0)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openProjectModal(project, 0);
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
                            <CheckCircle2
                              size={12}
                              style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }}
                            />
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
                  <div className="project-title-row">
                    {project.productLogo && (
                      <div className="project-brand-badge" aria-hidden="true">
                        <img
                          src={project.productLogo}
                          alt=""
                          className="brand-emblem-img"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <h3 className="project-title">{project.title}</h3>
                  </div>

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
                      onClick={() => openProjectModal(project, 0)}
                    >
                      <Eye size={16} />
                      <span>
                        {hasVideo
                          ? 'Ver Demo en Video, Capturas & Arquitectura'
                          : galleryCount > 1
                            ? `Explorar ${galleryCount} Capturas & Arquitectura`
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
            );
          })}
        </div>
      </div>

      {/* Case Study Architecture, Video & Interactive Auto-Carousel Modal */}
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
              <div className="modal-head-brand">
                {selectedProject.productLogo && (
                  <div className="project-brand-badge project-brand-badge--lg" aria-hidden="true">
                    <img
                      src={selectedProject.productLogo}
                      alt=""
                      className="brand-emblem-img"
                    />
                  </div>
                )}
                <div>
                  <span className="modal-eyebrow">{selectedProject.categoryLabel}</span>
                  <h3 id="case-study-modal-title" className="modal-title">
                    {selectedProject.title}
                  </h3>
                </div>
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

            {/* Real System Screenshots Interactive Auto-Carousel */}
            {currentGalleryImage && (
              <div
                className="modal-gallery-block"
                onMouseEnter={() => setModalImageHovered(true)}
                onMouseLeave={() => setModalImageHovered(false)}
              >
                <div className="modal-gallery-header">
                  <span className="modal-gallery-label">
                    <Images size={15} /> Capturas Reales ({activeImageIndex + 1}/{galleryList.length})
                  </span>

                  {galleryList.length > 1 && (
                    <div className="modal-gallery-arrows">
                      <button
                        type="button"
                        className={`modal-autoplay-btn ${modalAutoPlay ? 'is-playing' : ''}`}
                        onClick={() => setModalAutoPlay((prev) => !prev)}
                        aria-pressed={modalAutoPlay}
                        title={
                          modalAutoPlay
                            ? 'Pausar rotación automática'
                            : 'Activar rotación automática'
                        }
                      >
                        {modalAutoPlay ? <Pause size={13} /> : <Play size={13} />}
                        <span>{modalAutoPlay ? 'Auto' : 'Pausado'}</span>
                      </button>

                      <button
                        type="button"
                        className="modal-nav-arrow"
                        onClick={() => stepGallery(-1)}
                        aria-label="Captura anterior"
                      >
                        <ChevronLeft size={17} />
                      </button>
                      <button
                        type="button"
                        className="modal-nav-arrow"
                        onClick={() => stepGallery(1)}
                        aria-label="Siguiente captura"
                      >
                        <ChevronRight size={17} />
                      </button>
                    </div>
                  )}
                </div>

                {galleryList.length > 1 && (
                  <div className="modal-gallery-thumbs" role="tablist" aria-label="Seleccionar captura">
                    {galleryList.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        role="tab"
                        aria-selected={activeImageIndex === idx}
                        className={`modal-thumb-btn ${activeImageIndex === idx ? 'modal-thumb-btn--active' : ''}`}
                        onClick={() => setActiveImageIndex(idx)}
                      >
                        {img.label || `Captura ${idx + 1}`}
                      </button>
                    ))}
                  </div>
                )}

                <figure className="modal-gallery-figure">
                  <div className="modal-gallery-stage">
                    {currentGalleryImage.videoSrc ? (
                      <div className="modal-gallery-video-wrap">
                        <video
                          key={currentGalleryImage.videoSrc}
                          src={currentGalleryImage.videoSrc}
                          poster={currentGalleryImage.src}
                          className="modal-gallery-brand-video"
                          autoPlay
                          loop
                          muted
                          playsInline
                        />
                      </div>
                    ) : (
                      <img
                        key={currentGalleryImage.src}
                        src={currentGalleryImage.src}
                        alt={currentGalleryImage.caption}
                        className="modal-gallery-img"
                      />
                    )}
                    {galleryList.length > 1 && modalAutoPlay && !modalImageHovered && !reducedMotion && (
                      <span
                        key={`${currentGalleryImage.src}-bar`}
                        className="modal-autoplay-progress"
                        aria-hidden="true"
                      />
                    )}
                  </div>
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
