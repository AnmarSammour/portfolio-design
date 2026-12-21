import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import Carousel from '../components/Carousel';
import LearnedTabs from '../components/LearnedTabs';
import './Diploma.css';

const Diploma = () => {
  const { t } = useLanguage();

  // Images 2.png to 11.png
  const diplomaImages = Array.from({ length: 10 }, (_, i) => `${i + 2}.png`);

  return (
    <div className="diploma-page container">
      <div className="diploma-header">
        <span className="institution-badge">{t('diploma.institution')}</span>
        <h1>{t('diploma.title')}</h1>
      </div>

      <div className="diploma-body">
        <div className="diploma-info">
          <div className="info-card">
            <p className="diploma-desc">{t('diploma.description')}</p>
            <div className="diploma-support-row">
              <span className="diploma-support-badge">{t('diploma.support')}</span>
            </div>
          </div>

          <div className="learned-section">
            <h3>{t('diploma.learnedTitle')}</h3>
            <LearnedTabs />
          </div>
        </div>

        <div className="diploma-gallery">
          <div className="diploma-gallery-frame">
            <Carousel images={diplomaImages} height="420px" />
          </div>
          <p className="gallery-caption">{t('diploma.carouselCaption')}</p>
        </div>
      </div>
    </div>
  );
};

export default Diploma;
