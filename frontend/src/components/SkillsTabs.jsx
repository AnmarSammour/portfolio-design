import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { skillGroups } from '../data/skills';
import './SkillsTabs.css';

const SkillsTabs = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('graphic');

  const currentGroup = skillGroups.find((g) => g.key === activeTab) || skillGroups[0];

  return (
    <div className="compact-tabs-card">
      <div className="compact-tabs-header" role="tablist" aria-label={t('about.skillsTitle')}>
        {skillGroups.map((group) => (
          <button
            key={group.key}
            type="button"
            role="tab"
            aria-selected={activeTab === group.key}
            className={`compact-tab-btn ${activeTab === group.key ? 'active' : ''}`}
            onClick={() => setActiveTab(group.key)}
          >
            {t(group.tabKey)}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentGroup.key}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="compact-tabs-panel"
          role="tabpanel"
        >
          <ul className="skills-chips-grid">
            {currentGroup.skills.map((skill, index) => (
              <li key={index} className="skill-chip">
                {skill}
              </li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default SkillsTabs;
