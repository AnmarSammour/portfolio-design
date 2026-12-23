import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowLeft, FiExternalLink } from 'react-icons/fi';
import './ProjectCard.css';

const ProjectCard = ({ project, onOpenLightbox }) => {
  const { lang, t } = useLanguage();
  const coverImage = project.image || project.images?.[0] || '';
  const imageUrl = `http://localhost:5000/images/${project.coverImages?.[lang] || coverImage}`;
  const allImages = project.images || [];
  const secondImageUrl = allImages[1] ? `http://localhost:5000/images/${allImages[1]}` : null;
  const thirdImageUrl = allImages[2] ? `http://localhost:5000/images/${allImages[2]}` : null;

  const isFlip = project.displayType === 'flip';
  const isScroll = project.displayType === 'scroll';
  const isStationery = project.displayType === 'stationery';
  const isGuideline = project.displayType === 'guideline';
  const isShowcase = project.displayType === 'showcase';
  const isUI = Array.isArray(project.category)
    ? project.category.includes('ui')
    : project.category === 'ui';

  const projectLink = project.link || `/portfolio/${project.id}`;
  const isExternal = /^https?:\/\//i.test(projectLink);

  const renderActionLink = (className) => {
    if (isExternal) {
      return (
        <a
          href={projectLink}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
          onClick={(e) => e.stopPropagation()}
        >
          <span>{t('portfolio.viewProject')}</span>
          <FiExternalLink className="btn-icon" />
        </a>
      );
    }

    return (
      <Link
        to={projectLink}
        className={className}
        onClick={(e) => e.stopPropagation()}
      >
        <span>{t('portfolio.viewProject')}</span>
        {lang === 'ar' ? <FiArrowLeft className="btn-icon" /> : <FiArrowRight className="btn-icon" />}
      </Link>
    );
  };

  // Get category display text
  const getCategoryText = () => {
    if (Array.isArray(project.category)) {
      return project.category.map(cat => t(`portfolio.categories.${cat}`)).join(' / ');
    }
    return t(`portfolio.categories.${project.category}`);
  };

  // Get subcategory display text if UI
  const getSubCategoryText = () => {
    if (isUI && project.subCategory) {
      return t(`portfolio.subCategories.${project.subCategory}`);
    }
    return '';
  };

  // Get display type specific metadata
  const getDisplayTypeInfo = () => {
    if (isFlip) return { titleKey: 'displayTypes.flip', icon: 'flip' };
    if (isScroll) return { titleKey: 'displayTypes.scroll', icon: 'scroll' };
    if (isStationery) return { titleKey: 'displayTypes.stationery', icon: 'stationery' };
    if (isGuideline) return { titleKey: 'displayTypes.guideline', icon: 'guideline' };
    if (isShowcase) return { titleKey: 'displayTypes.showcase', icon: 'showcase' };
    return { titleKey: 'displayTypes.standard', icon: 'standard' };
  };

  return (
    <div className={`project-card ${isFlip ? 'flip-card' : ''} ${isScroll ? 'scroll-card' : ''} ${isStationery ? 'stationery-card' : ''} ${isGuideline ? 'guideline-card' : ''} ${isShowcase ? 'showcase-card' : ''}`}>
      <div className="card-image-wrapper" onClick={() => onOpenLightbox && onOpenLightbox(project)}>
        {isFlip ? (
          <div className="flip-inner">
            <div className="flip-front">
              <img
                src={imageUrl}
                alt={project.title[lang]}
                className={`card-image ${project.imageFit === 'contain' ? 'img-contain' : ''}`}
                onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
              />
            </div>
            <div className="flip-back">
              {secondImageUrl && (
                <img
                  src={secondImageUrl}
                  alt={project.title[lang]}
                  className="card-image"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
                />
              )}
            </div>
          </div>
        ) : isScroll ? (
          <>
            <img
              src={imageUrl}
              alt={project.title[lang]}
              className={`card-image ${project.imageFit === 'contain' ? 'img-contain' : ''} scroll-image`}
              onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
            />
            <div className="card-scroll-overlay">
              {renderActionLink('scroll-view-btn')}
            </div>
          </>
        ) : isStationery ? (
          <div className="stationery-front">
            <img
              src={imageUrl}
              alt={project.title[lang]}
              className={`card-image ${project.imageFit === 'contain' ? 'img-contain' : ''} stationery-image`}
              onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
            />
            <div className="stationery-overlay">
              <div className="stationery-category">{getCategoryText()}</div>
              <h4 className="stationery-title">{project.title[lang]}</h4>
              {renderActionLink('stationery-view-btn')}
            </div>
          </div>
        ) : isGuideline ? (
          <div className="guideline-content">
            <img
              src={imageUrl}
              alt={project.title[lang]}
              className={`card-image ${project.imageFit === 'contain' ? 'img-contain' : ''} guideline-image`}
              onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
            />
            <div className="guideline-overlay">
              <div className="guideline-category">{getCategoryText()}</div>
              <h4 className="guideline-title">{project.title[lang]}</h4>
              {renderActionLink('guideline-view-btn')}
            </div>
          </div>
        ) : isShowcase ? (
          <div className="showcase-carousel">
            <div className="showcase-image">
              <img
                src={imageUrl}
                alt={project.title[lang]}
                className={`card-image ${project.imageFit === 'contain' ? 'img-contain' : ''} showcase-image`}
                onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
              />
            </div>
            <div className="showcase-images">
              {allImages.map((img, idx) => (
                <img
                  key={idx}
                  src={`http://localhost:5000/images/${img}`}
                  alt={`Showcase ${idx + 1}`}
                  className={`showcase-thumb ${idx === 0 ? 'active' : ''}`}
                />
              ))}
            </div>
            <div className="showcase-overlay">
              <div className="showcase-category">{getCategoryText()}</div>
              <h4 className="showcase-title">{project.title[lang]}</h4>
              {renderActionLink('showcase-view-btn')}
            </div>
          </div>
        ) : (
          <>
            <img
              src={imageUrl}
              alt={project.title[lang]}
              className={`card-image ${project.imageFit === 'contain' ? 'img-contain' : ''}`}
              onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
            />
            <div className="card-overlay">
              {renderActionLink('view-btn')}
            </div>
          </>
        )}
      </div>

      <div className="card-content">
        <div className="card-meta-row">
          <span className="card-category">{getCategoryText()}</span>
          {getSubCategoryText() && <span className="card-subcategory">{getSubCategoryText()}</span>}
        </div>

        <h3 className="card-title">{project.title[lang]}</h3>

        {project.description?.[lang] && (
          <p className="card-description">{project.description[lang]}</p>
        )}

        <div className="card-footer">
          {renderActionLink('card-action-link')}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;