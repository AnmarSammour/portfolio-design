import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { FiMenu, FiX, FiGlobe } from 'react-icons/fi';
import './Header.css';

const homeSectionIds = ['hero', 'about', 'diploma', 'portfolio-preview', 'contact'];

const Header = () => {
  const { lang, toggleLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState('hero');
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    if (!isHome) {
      navigate('/', { state: { scrollTo: id } });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Handle scroll on mount if directed from another page
  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
      // Clear state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  useEffect(() => {
    if (!isHome) return undefined;

    let animationFrameId = null;
    const updateActiveSection = () => {
      const headerHeight = document.querySelector('.header')?.getBoundingClientRect().height || 0;
      const activationLine = headerHeight + 48;
      const sections = homeSectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      const sectionAtLine = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= activationLine && bounds.bottom > activationLine;
      });
      const previousSection = [...sections].reverse().find(
        (section) => section.getBoundingClientRect().top <= activationLine
      );
      const nextSection = sections.find(
        (section) => section.getBoundingClientRect().top > activationLine
      );

      setActiveSectionId((sectionAtLine || previousSection || nextSection)?.id || 'hero');
    };

    const scheduleUpdate = () => {
      if (animationFrameId !== null) return;
      animationFrameId = window.requestAnimationFrame(() => {
        animationFrameId = null;
        updateActiveSection();
      });
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (animationFrameId !== null) window.cancelAnimationFrame(animationFrameId);
    };
  }, [isHome]);

  const currentSectionId = isHome ? activeSectionId : null;

  const navLinks = [
    { name: t('nav.home'), id: 'hero' },
    { name: t('nav.about'), id: 'about' },
    { name: t('nav.diploma'), id: 'diploma' },
    { name: t('nav.portfolio'), id: 'portfolio-preview' },
    { name: t('nav.contact'), id: 'contact' },
  ];

  const handleMenuToggle = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo" onClick={() => scrollToSection('hero')}>
          AS
        </div>

        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.id} className="nav-item">
                <button 
                  className={`nav-link ${currentSectionId === link.id ? 'active' : ''}`}
                  aria-current={currentSectionId === link.id ? 'location' : undefined}
                  onClick={() => scrollToSection(link.id)}
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button className="lang-toggle" onClick={toggleLanguage}>
            <FiGlobe size={20} />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>
          
          <button className="menu-toggle" onClick={handleMenuToggle}>
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
