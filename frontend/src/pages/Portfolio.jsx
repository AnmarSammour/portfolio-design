import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import './Portfolio.css';

const Portfolio = () => {
  const { t, lang } = useLanguage();
  const [lightboxProject, setLightboxProject] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [uiSubFilter, setUiSubFilter] = useState('all');

  const categories = ['all', 'logos', 'branding', 'print', 'social', 'icons', 'ui'];

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === 'ui') {
      setUiSubFilter('all');
    }
  };

  const filteredProjects = projects.filter(p => {
    const matchesCategory = activeCategory === 'all'
      ? true
      : Array.isArray(p.category)
        ? p.category.includes(activeCategory)
        : p.category === activeCategory;

    if (!matchesCategory) return false;

    if (activeCategory === 'ui' && uiSubFilter !== 'all') {
      return p.subCategory === uiSubFilter;
    }

    return true;
  });

  return (
    <div className="portfolio-page container page-with-footer-spacing">
      <div className="portfolio-header">
        <h1>{t('portfolio.title')}</h1>
        <p>{t('portfolio.description')}</p>
      </div>

      {/* Categories */}
      <div className="categories-nav">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => handleCategoryChange(cat)}
          >
            {t(`portfolio.categories.${cat}`)}
          </button>
        ))}
      </div>

      {/* UI/UX Sub-category Dropdown Filter */}
      {activeCategory === 'ui' && (
        <div className="ui-subfilter-bar">
          <label htmlFor="ui-subfilter-select" className="ui-subfilter-label">
            {t('portfolio.uiFilterLabel')}
          </label>
          <div className="ui-select-wrapper">
            <select
              id="ui-subfilter-select"
              className="ui-subfilter-select"
              value={uiSubFilter}
              onChange={(e) => setUiSubFilter(e.target.value)}
            >
              <option value="all">{t('portfolio.subCategories.all')}</option>
              <option value="diploma">{t('portfolio.subCategories.diploma')}</option>
              <option value="personal">{t('portfolio.subCategories.personal')}</option>
            </select>
            <FiChevronDown className="ui-select-arrow" aria-hidden="true" />
          </div>
        </div>
      )}

      {/* Grid */}
      {filteredProjects.length > 0 ? (
        <motion.div layout className="projects-grid">
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} onOpenLightbox={setLightboxProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="no-results">
          <p>{t('portfolio.noResults')}</p>
        </div>
      )}

      {/* Lightbox */}
      {lightboxProject && (
        <div className="lightbox-overlay" onClick={() => setLightboxProject(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-lightbox" onClick={() => setLightboxProject(null)}>&times;</button>
            <img
              src={`http://localhost:5000/images/${lightboxProject.coverImages?.[lang] || lightboxProject.image || lightboxProject.images[0]}`}
              alt={lightboxProject.title[lang]}
              className="lightbox-image"
            />
            {lightboxProject.displayType === 'flip' && lightboxProject.images[1] && (
              <img
                src={`http://localhost:5000/images/${lightboxProject.images[1]}`}
                alt={`${lightboxProject.title[lang]} back`}
                className="lightbox-image"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
