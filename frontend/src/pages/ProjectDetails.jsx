import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';
import Carousel from '../components/Carousel';
import { FiArrowLeft, FiArrowRight, FiChevronDown } from 'react-icons/fi';
import './ProjectDetails.css';

const ProjectDetails = () => {
  const { id } = useParams();
  const { lang, t } = useLanguage();
  const [activeFlip, setActiveFlip] = useState(null);
  const [selectedDetailView, setSelectedDetailView] = useState({ projectId: null, viewId: null });
  const [expandedDetailViews, setExpandedDetailViews] = useState({ projectId: null, viewIds: [] });
  const project = projects.find(p => p.id === id);

  if (!project) {
    return <div className="container" style={{padding: '4rem'}}>Project not found.</div>;
  }

  const getImageUrl = (img) => `http://localhost:5000/images/${img}`;
  const defaultDetailView = project.detailViews?.find(view => view.default) || project.detailViews?.[0];
  const activeDetailViewId = selectedDetailView.projectId === id ? selectedDetailView.viewId : null;
  const activeDetailView = project.detailViews?.find(view => view.id === activeDetailViewId) || defaultDetailView;
  const expandedDetailViewIds = expandedDetailViews.projectId === id ? expandedDetailViews.viewIds : [];
  const detailViewButtons = project.detailViewButtonsBelow
    ? project.detailViews.filter(view => !view.default)
    : project.detailViews;

  const renderScreenSections = (sections, hideScreenTitles = false) => (
    <div className={`screen-gallery ${project.cropScreenImages ? 'screen-gallery-cropped' : ''}`}>
      {sections
        .filter((section) => section.screens.some((screen) => !screen.languages || screen.languages.includes(lang)))
        .map((section) => (
        <section
          className={`screen-gallery-section ${section.compact ? 'screen-gallery-section-compact' : ''}`}
          key={section.title.en}
        >
          {!section.hideTitle && (
            <div className="screen-section-heading">
              <h3>{section.title[lang]}</h3>
            </div>
          )}
          <div className="screen-gallery-grid">
            {section.screens
              .filter((screen) => !screen.languages || screen.languages.includes(lang))
              .map((screen) => (
              <article className="screen-gallery-card" key={screen.title.en}>
                <div className="screen-image-frame">
                  <img
                    src={getImageUrl(screen.image[lang])}
                    alt={screen.title[lang]}
                    className="screen-gallery-image"
                  />
                </div>
                {!hideScreenTitles && <h4>{screen.title[lang]}</h4>}
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );

  const selectDetailView = (viewId) => {
    setSelectedDetailView({ projectId: id, viewId });
  };

  const toggleDetailView = (viewId) => {
    setExpandedDetailViews((current) => {
      const openViews = current.projectId === id ? current.viewIds : [];
      const viewIds = openViews.includes(viewId)
        ? openViews.filter((openViewId) => openViewId !== viewId)
        : [...openViews, viewId];
      return { projectId: id, viewIds };
    });
  };

  return (
    <div className="project-details-page container page-with-footer-spacing">
      <Link to="/portfolio" className="back-link">
        {lang === 'en' ? <FiArrowLeft /> : <FiArrowRight />} {t('projectDetails.backToPortfolio')}
      </Link>

      <div className="project-header">
        <h1>{project.title[lang]}</h1>
        <div className="project-meta">
          <span className="project-cat">
            {Array.isArray(project.category) 
              ? project.category.map(cat => t(`portfolio.categories.${cat}`)).join(' / ') 
              : t(`portfolio.categories.${project.category}`)}
          </span>
          {(Array.isArray(project.category) ? project.category.includes('ui') : project.category === 'ui') && project.subCategory && (
            <span className="project-cat" style={{ marginInlineStart: '0.5rem' }}>
              {t(`portfolio.subCategories.${project.subCategory}`)}
            </span>
          )}
        </div>
      </div>

      <div className="project-content-grid">
        <div className="project-info">
          <h2>{t('projectDetails.aboutProject')}</h2>
          <p className="project-desc">{project.description[lang]}</p>
          
          <div className="tools-used">
             <h3>{t('projectDetails.toolsUsed')}</h3>
             <ul className="tools-list">
               {(Array.isArray(project.category) ? project.category.includes('ui') : project.category === 'ui') ? (
                 <>
                   <li>Figma</li>
                 </>
               ) : (
                 <>
                   <li>Adobe Photoshop</li>
                   <li>Adobe Illustrator</li>
                   {(Array.isArray(project.category) ? project.category.includes('print') : project.category === 'print') && <li>Adobe InDesign</li>}
                 </>
               )}
             </ul>
          </div>
          {project.sourceLink && (
            <a
              href={project.sourceLink}
              target="_blank"
              rel="noopener noreferrer"
              className="project-source-link"
            >
              {t('projectDetails.originalWebsite')}
            </a>
          )}
          {project.link && /^https?:\/\//i.test(project.link) && (
            <div style={{ marginTop: '1.5rem' }}>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flip-btn"
                style={{ width: 'fit-content', textDecoration: 'none' }}
              >
                {t('projectDetails.openExternal')}
              </a>
            </div>
          )}
        </div>

        <div className="project-visuals">
          {project.detailViews ? (
            project.detailViewButtonsBelow ? (
              <div className="project-detail-options">
                {defaultDetailView && renderScreenSections(defaultDetailView.screenSections, true)}
                {detailViewButtons.map((view) => {
                  const isExpanded = expandedDetailViewIds.includes(view.id);
                  const panelId = `project-view-${id}-${view.id}`;

                  return (
                    <section className="project-detail-option" key={view.id}>
                      <button
                        type="button"
                        className={`project-detail-option-toggle ${isExpanded ? 'active' : ''}`}
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() => toggleDetailView(view.id)}
                      >
                        <span>{view.title[lang]}</span>
                        <FiChevronDown className={isExpanded ? 'expanded' : ''} aria-hidden="true" />
                      </button>
                      <div className="project-detail-option-content" id={panelId} hidden={!isExpanded}>
                        {isExpanded && renderScreenSections(view.screenSections)}
                      </div>
                    </section>
                  );
                })}
              </div>
            ) : (
              <div className="project-detail-views">
                <div className="project-detail-view-tabs" role="tablist" aria-label={project.title[lang]}>
                  {detailViewButtons.map((view) => (
                    <button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={activeDetailView?.id === view.id}
                      className={`project-detail-view-tab ${activeDetailView?.id === view.id ? 'active' : ''}`}
                      onClick={() => selectDetailView(view.id)}
                    >
                      {view.title[lang]}
                    </button>
                  ))}
                </div>
                {activeDetailView && renderScreenSections(activeDetailView.screenSections)}
              </div>
            )
          ) : project.screenSections ? (
            renderScreenSections(project.screenSections)
          ) : (
            <>
          {/* Cover Image - Always First */}
           <div className="visual-section cover-section">
              <img 
                src={getImageUrl(project.images[0])} 
                alt="Project Cover" 
                className={`detail-image cover-image ${project.imageFit === 'contain' ? 'img-contain' : ''}`} 
              />
           </div>

          {/* Stationery (Mixed Interactive) Logic */}
          {project.detailsType === 'stationery' && project.stationeryItems && (
            <div className="visual-section stationery-section">
              <h3>{t('projectDetails.gallery')}</h3>
              <div className="stationery-grid">
                {project.stationeryItems.map((item, index) => {
                  // Skip item if it matches the cover image
                  if (item.src === project.images[0]) return null;

                  return (
                  <div key={index} className={`stationery-item ${item.type === 'scroll' ? 'full-width' : ''}`}>
                    {item.title && <h4>{item.title[lang]}</h4>}
                    
                    {item.type === 'standard' && (
                      <div className="standard-item-wrapper">
                         <img src={getImageUrl(item.src)} alt={item.title?.[lang]} className="detail-image" />
                      </div>
                    )}
                    
                    {item.type === 'scroll' && (
                      <div className="scroll-container">
                        <img src={getImageUrl(item.src)} alt={item.title?.[lang] || 'Print Design'} className="scroll-image" />
                      </div>
                    )}

                    {item.type === 'flip' && (
                       <div className="flip-wrapper">
                          <div className={`detail-flip-card ${item.title.en.toLowerCase().includes('envelope') ? 'wide-flip' : ''} ${activeFlip === index ? 'flipped' : ''}`}>
                             <div className="detail-flip-inner">
                               <div className="detail-flip-front">
                                  <img src={getImageUrl(item.front)} alt={`${item.title[lang]} Front`} />
                               </div>
                               <div className="detail-flip-back">
                                  <img src={getImageUrl(item.back)} alt={`${item.title[lang]} Back`} />
                               </div>
                             </div>
                          </div>
                          <button className="flip-btn" onClick={() => setActiveFlip(activeFlip === index ? null : index)}>
                             {t('projectDetails.rotateCard')} <span className="icon">↻</span>
                          </button>
                       </div>
                    )}
                  </div>
                )})}
              </div>
            </div>
          )}

          {/* Logic based on detailsType (Guideline / Showcase / Standard) */}
          {project.detailsType === 'guideline' && project.images[1] && (
            <div className="visual-section guideline-section">
               <h3>{t('projectDetails.guidelines')}</h3>
               <div className="guideline-container">
                  <img src={getImageUrl(project.images[1])} alt="Brand Guidelines" className="guideline-image" />
               </div>
            </div>
          )}

          {(project.detailsType === 'showcase' || project.detailsType === 'standard' || !project.detailsType) && project.images.length > 1 && (
            <div className="visual-section showcase-section">
               <h3>{t('projectDetails.gallery')}</h3>
               {/* Pass all images except the first one to Carousel */}
               <Carousel images={project.images.slice(1)} height="500px" />
            </div>
          )}

          {/* Fallback: If no specific type matches but images exist, show them */}
          {project.detailsType !== 'guideline' && project.detailsType !== 'showcase' && project.detailsType !== 'standard' && project.images.length > 1 && (
             <div className="visual-section grid-section">
                <h3>{t('projectDetails.gallery')}</h3>
                <div className="project-images-grid">
                  {project.images.filter((img, i) => {
                      if (i === 0) return false; // Skip cover
                      if (project.detailsType === 'stationery' && project.stationeryItems) {
                          return !project.stationeryItems.some(item => 
                              item.src === img || item.front === img || item.back === img
                          );
                      }
                      return true;
                  }).map((img, index) => (
                    <img key={index} src={getImageUrl(img)} alt={`Project detail ${index + 1}`} className="detail-grid-image" />
                  ))}
                </div>
             </div>
          )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
