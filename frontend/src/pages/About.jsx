import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import SkillsTabs from '../components/SkillsTabs';
import { motion } from 'framer-motion';
import './About.css';

const About = () => {
  const { t } = useLanguage();

  return (
    <div className="about-page container">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="about-header"
      >
        <h1>{t('about.title')}</h1>
        <p className="section-desc">{t('about.description')}</p>
      </motion.div>

      <div className="about-content">
        <div className="about-text-column">
          <div className="about-card">
            <p className="about-bio">{t('about.content')}</p>
          </div>
        </div>

        <div className="about-skills-column">
          <h3>{t('about.skillsTitle')}</h3>
          <SkillsTabs />
        </div>
      </div>
    </div>
  );
};

export default About;
