import React, { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { FiSearch, FiChevronDown } from 'react-icons/fi';
import './AllProjects.css';

const AllProjects = () => {
  const { t, lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [uiSubFilter, setUiSubFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['all', 'logos', 'social', 'icons', 'branding', 'print', 'ui'];

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === 'ui') {
      setUiSubFilter('all');
    }
  };

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesCategory = activeCategory === 'all'
        ? true
        : Array.isArray(project.category)
          ? project.category.includes(activeCategory)
          : project.category === activeCategory;

      const matchesSubCategory = activeCategory === 'ui' && uiSubFilter !== 'all'
        ? project.subCategory === uiSubFilter
        : true;

      const matchesSearch = project.title[lang].toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description[lang].toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSubCategory && matchesSearch;
    });
  }, [activeCategory, uiSubFilter, searchQuery, lang]);

  return (
    <div className="all-projects-page container page-with-footer-spacing">
      <div className="page-header">
        <h1>{t('nav.allProjects')}</h1>

        <div className="search-bar">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder={t('portfolio.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => handleCategoryChange(cat)}
          >
            {t(`portfolio.categories.${cat}`)}
          </button>
        ))}
      </div>

      {activeCategory === 'ui' && (
        <div className="ui-subfilter-bar">
          <label htmlFor="all-ui-subfilter-select" className="ui-subfilter-label">
            {t('portfolio.uiFilterLabel')}
          </label>
          <div className="ui-select-wrapper">
            <select
              id="all-ui-subfilter-select"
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

      {filteredProjects.length > 0 ? (
        <div className="projects-grid">
          {filteredProjects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>{t('portfolio.noResults')}</p>
        </div>
      )}
    </div>
  );
};

export default AllProjects;
