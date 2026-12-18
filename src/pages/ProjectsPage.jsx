import React, { useState, useMemo } from 'react';
import { projects, projectCategories } from '../data/projects';
import { Link } from '../router/Router';
import Breadcrumbs from '../components/Breadcrumbs';

function badgeFor(p) {
  if (p.tech_details && p.tech_details.host === 'Raspberry Pi 4B') {
    return { text: 'live', kind: 'ok' };
  }
  const hasLinks = p.links && Object.keys(p.links).length > 0;
  if (!hasLinks) return { text: 'private', kind: 'amber' };
  if (p.category && p.category.startsWith('Open Source')) {
    return { text: 'open source', kind: 'ok' };
  }
  return { text: String(p.year), kind: 'amber' };
}

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory =
        selectedCategory === 'All' || p.category.toLowerCase().includes(selectedCategory.toLowerCase());

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.tags && p.tags.some((t) => t.toLowerCase().includes(q))) ||
        (p.tech_details && JSON.stringify(p.tech_details).toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="page-container">
      <Breadcrumbs current="Projects" />

      <header className="page-header">
        <h1>Projects</h1>
        <p className="page-header__sub">
          Production systems, AI pipelines and open source work. Each one has a case study with its architecture and numbers.
        </p>
      </header>

      <div className="filter-bar">
        <div className="filter-categories" role="tablist" aria-label="Project Categories">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${selectedCategory === cat ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* phones: one native dropdown instead of nine wrapping chips */}
        <select
          className="filter-select search-input"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          aria-label="Project category"
        >
          {projectCategories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
        </select>

        <div className="search-input-wrap">
          <input
            type="text"
            className="search-input"
            placeholder="Search stack, tech, keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search projects"
          />
        </div>
      </div>

      <div className="pj-list">
        <div className="pj-head" aria-hidden="true">
          <span>Project</span>
          <span>Type</span>
          <span>Stack</span>
          <span>Status</span>
        </div>
        {filteredProjects.map((p) => {
          const badge = badgeFor(p);
          return (
            <Link to={`/projects/${p.slug}`} className="pj-row" key={p.slug || p.title}>
              <div className="pj-row__main">
                <h2 className="pj-row__title">{p.title}</h2>
                <p className="pj-row__desc">{p.description}</p>
              </div>
              <span className="pj-row__type">{p.category}</span>
              <span className="pj-row__stack">{p.tags.slice(0, 4).join(', ')}</span>
              <span className={`pj-row__status${badge.kind === 'ok' ? ' is-ok' : ''}`}>{badge.text}</span>
            </Link>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <p className="empty-state">No projects match. Try another category or a different search.</p>
      )}
    </div>
  );
}
