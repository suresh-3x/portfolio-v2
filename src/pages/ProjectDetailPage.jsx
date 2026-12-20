import React from 'react';
import { useRouter, Link } from '../router';
import PagerFooter from '../components/PagerFooter';
import { projects } from '../data/projects';
import { profile } from '../data/profile';
import { systemFor } from '../data/systems';
import Flow from '../components/Flow';
import { ArrowLeft, Maximize2 } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { lightSrc, fallbackTo } from '../utils/img';

// tech_details keys are snake_case in the data: show them as plain labels.
const specLabel = (key) => {
  const text = key.replace(/_/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export default function ProjectDetailPage() {
  const { route } = useRouter();
  const slug = route.params?.slug;
  const project = route.data || projects.find((p) => p.slug === slug);

  const [activeGalleryIdx, setActiveGalleryIdx] = React.useState(0);
  const [lightboxImg, setLightboxImg] = React.useState(null);

  if (!project) {
    return (
      <div className="page-container notfound">
        <h1>Project not found</h1>
        <p className="notfound__sub">That case study moved or never existed.</p>
        <Link to="/projects" className="btn-action btn-action--primary">
          <ArrowLeft size={14} aria-hidden="true" /> Back to all projects
        </Link>
      </div>
    );
  }

  // Find index for next/prev navigation
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const imageSrc = project.image || '/images/projects/default.svg';
  const system = systemFor(`/projects/${project.slug}`);

  return (
    <div className="page-container">
      <Breadcrumbs trail={[{ label: 'Projects', to: '/projects' }]} current={project.title} />

      <header className="page-header">
        <div className="page-header__meta">
          <span className="chip">{project.category}</span>
          <span className="mono">{project.year}</span>
          {project.tech_details?.host && <span className="chip">Runs on {project.tech_details.host}</span>}
        </div>

        <h1>{project.title}</h1>
        <p className="page-header__sub">{project.description}</p>
      </header>

      {/* Metrics Row */}
      {project.key_metrics && project.key_metrics.length > 0 && (
        <div className="project-metrics-grid" role="region" aria-label="Key project metrics">
          {project.key_metrics.map((m) => (
            <div className="metric-card" key={m.label}>
              <div className="metric-card__value">{m.value}</div>
              <div className="metric-card__label">{m.label}</div>
              {m.note && <div className="metric-card__note">{m.note}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Main Grid: Architecture Deep Dive + Sidebar */}
      <div className="project-detail-grid">
        <div className="detail-main">
          {project.image && (
            <figure className="shot">
              <button
                type="button"
                className="shot__canvas"
                onClick={() => setLightboxImg({ src: imageSrc, caption: project.image_caption || `${project.title} production snapshot` })}
                aria-label="Open the screenshot full size"
              >
                <img
                  src={lightSrc(imageSrc)}
                  alt={`${project.title} ${/\.svg$/.test(imageSrc) ? 'diagram' : 'screenshot'}`}
                  loading="eager"
                  decoding="async"
                  onError={fallbackTo(imageSrc)}
                />
              </button>
              {project.image_caption && (
                <figcaption className="shot__caption">
                  <span>{project.image_caption}</span>
                </figcaption>
              )}
            </figure>
          )}

          {/* Problem & Solution */}
          {project.problem && (
            <section className="detail-section">
              <h2>The problem</h2>
              <p>{project.problem}</p>
            </section>
          )}

          {project.solution && (
            <section className="detail-section">
              <h2>The solution</h2>
              <p>{project.solution}</p>
            </section>
          )}

          {/* Architecture Summary */}
          {project.architecture_summary && (
            <section className="detail-section">
              <h2>Architecture and data flow</h2>
              {system && (
                <div className="sys__viz sys__viz--page">
                  <Flow steps={system.flow} label={`${project.title}: how a job moves through it`} />
                  <p className="sys__caption">{system.caption}</p>
                </div>
              )}
              <p>{project.architecture_summary}</p>
            </section>
          )}

          {/* Long Description */}
          {project.long_description && (
            <section className="detail-section">
              <h2>Implementation details</h2>
              <p>{project.long_description}</p>
            </section>
          )}

          {/* Interactive Screen Gallery (for Multi-Screen apps) */}
          {project.gallery && project.gallery.length > 0 && (
            <section className="detail-section project-gallery-section">
              <h2>Screens</h2>

              {/* Active Featured Screen */}
              {(() => {
                const activeItem = project.gallery[activeGalleryIdx] || project.gallery[0];
                const activeSrc = typeof activeItem === 'string' ? activeItem : activeItem.src;
                const activeLabel = typeof activeItem === 'string' ? `Screen ${activeGalleryIdx + 1}` : activeItem.label;

                return (
                  <div className="gallery-featured-card">
                    <div className="gallery-featured-header">
                      <span>
                        {activeGalleryIdx + 1} of {project.gallery.length}: <strong>{activeLabel}</strong>
                      </span>
                      <button
                        type="button"
                        className="shot__expand"
                        onClick={() => setLightboxImg({ src: activeSrc, caption: activeLabel })}
                      >
                        <Maximize2 size={13} aria-hidden="true" /> Full size
                      </button>
                    </div>

                    <div
                      className="gallery-featured-viewport"
                      onClick={() => setLightboxImg({ src: activeSrc, caption: activeLabel })}
                    >
                      <img
                        src={lightSrc(activeSrc)}
                        alt={`${project.title} - ${activeLabel}`}
                        loading="lazy"
                        decoding="async"
                        onError={fallbackTo(activeSrc)}
                      />
                    </div>
                  </div>
                );
              })()}

              {/* Thumbnails grid */}
              <div className="gallery-thumbnails-strip" role="tablist" aria-label="Project screenshot thumbnails">
                {project.gallery.map((item, idx) => {
                  const src = typeof item === 'string' ? item : item.src;
                  const label = typeof item === 'string' ? `Screen ${idx + 1}` : item.label;
                  const isActive = idx === activeGalleryIdx;

                  return (
                    <button
                      key={src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`gallery-thumb-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveGalleryIdx(idx)}
                    >
                      <img
                        src={lightSrc(src)}
                        alt={`${project.title} thumbnail ${idx + 1}: ${label}`}
                        loading="lazy"
                        decoding="async"
                        onError={fallbackTo(src)}
                      />
                      <span className="gallery-thumb-label">{label}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Key Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <section className="detail-section">
              <h2>Engineering highlights</h2>
              <ul className="highlights-list">
                {project.highlights.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Technical Specifications */}
          {project.tech_details && (
            <section className="detail-section">
              <h2>Technical specifications</h2>
              <table className="tech-specs-table">
                <tbody>
                  {Object.entries(project.tech_details).map(([key, val]) => (
                    <tr key={key}>
                      <th scope="row">{specLabel(key)}</th>
                      <td>{String(val)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </div>

        {/* Sidebar */}
        <aside className="detail-sidebar">
          {/* Action Links */}
          <div className="sidebar-box">
            <h3>Links</h3>
            <div className="action-links">
              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-action btn-action--primary"
                  aria-label={`View GitHub repository for ${project.title}`}
                >
                  View on GitHub
                </a>
              )}
              {project.links?.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-action"
                  aria-label={`Launch live demo for ${project.title}`}
                >
                  Open the live demo
                </a>
              )}
              {project.links?.external && (
                <a
                  href={project.links.external}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-action"
                  aria-label={`Visit external website for ${project.title}`}
                >
                  Visit the site
                </a>
              )}
              {!project.links?.github && !project.links?.demo && !project.links?.external && (
                <p className="action-links__empty">
                  Private production system. Code samples available on request.
                </p>
              )}
            </div>
          </div>

          {/* Technology Tags */}
          <div className="sidebar-box">
            <h3>Technologies</h3>
            <ul className="chips">
              {project.tags.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
          </div>

          {/* Quick Contact Box */}
          <div className="sidebar-box">
            <h3>Talk about this system</h3>
            <p>Happy to go through the architecture, the limits it hit and how it runs in production.</p>
            <a href={`mailto:${profile.email}`} className="btn-action">
              Email me about it
            </a>
          </div>
        </aside>
      </div>

      <PagerFooter prev={prevProject} next={nextProject} base="/projects" allLabel="All projects" />

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setLightboxImg(null)}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <span>{lightboxImg.caption}</span>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setLightboxImg(null)}
                aria-label="Close preview"
              >
                Close (Esc)
              </button>
            </div>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.caption || 'Expanded preview'}
              className="lightbox-img"
            />
          </div>
        </div>
      )}
    </div>
  );
}
