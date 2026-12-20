import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import './LearnedTabs.css';

const LearnedTabs = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('graphic');

  const tabs = [
    { key: 'graphic', label: t('diploma.learnedTabs.graphic') },
    { key: 'uiux', label: t('diploma.learnedTabs.uiux') },
  ];

  const items = Array.isArray(t(`diploma.learnedGroups.${activeTab}`))
    ? t(`diploma.learnedGroups.${activeTab}`)
    : [];

  return (
    <div className="learned-tabs-wrapper">
      <div className="learned-tabs-header" role="tablist" aria-label={t('diploma.learnedTitle')}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            className={`learned-tab-btn ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.ul
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="learned-compact-list"
          role="tabpanel"
        >
          {items.map((item, index) => (
            <li key={index} className="learned-compact-item">
              <span className="learned-check" aria-hidden="true">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
};

export default LearnedTabs;
