import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { projects } from '../data/projects';
import SkillsTabs from '../components/SkillsTabs';
import LearnedTabs from '../components/LearnedTabs';
import ProjectCard from '../components/ProjectCard';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin } from 'react-icons/fi';
import { FaWhatsapp, FaBehance, FaLaptopCode } from 'react-icons/fa';
import Carousel from '../components/Carousel';
import './Home.css';

const Home = () => {
  const { lang, t } = useLanguage();

  // Featured projects for Home page preview (2 UI/UX + 1 Graphic Design)
  const featuredProjects = projects.filter(p => p.featuredOnHome).slice(0, 3);

  // Diploma images
  const diplomaImages = Array.from({ length: 10 }, (_, i) => `c2c/post_${String(i + 1).padStart(2, '0')}.png`);

  // Contact links
  const contactLinks = [
    { nameKey: 'contact.email', icon: <FiMail />, url: 'mailto:anmarsammour@gmail.com', detail: 'anmarsammour@gmail.com' },
    { nameKey: 'contact.whatsapp', icon: <FaWhatsapp />, url: 'https://wa.me/%2B970595351929', detail: '+970 59 535 1929' },
    { nameKey: 'contact.linkedin', icon: <FiLinkedin />, url: 'https://www.linkedin.com/in/anmarsammour', detail: 'Anmar Sammour' },
    { nameKey: 'contact.behance', icon: <FaBehance />, url: 'https://www.behance.net/anmarsammour', detail: 'Portfolio' },
  ];

  const freelanceLinks = [
    { nameKey: 'contact.mostaql', url: 'https://mostaql.com/u/Anmar_Sammour' },
    { nameKey: 'contact.khamsat', url: 'https://khamsat.com/user/anmarsammour' },
    { nameKey: 'contact.upwork', url: 'https://www.upwork.com/freelancers/~01b9de6b268a92452c' },
    { nameKey: 'contact.baaeed', url: 'https://baaeed.com/u/Anmar_Sammour' },
    { nameKey: 'contact.freelancer', url: 'https://www.freelancer.com/u/anmarsammour2' },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section id="hero" className="hero">
        <div className="hero-bg-decor" aria-hidden="true">
          <div className="design-grid"></div>
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
        </div>

        <div className="container hero-content hero-split">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="hero-text"
          >
            <div className="hero-eyebrow">
              <span className="hero-status-dot" aria-hidden="true"></span>
              <span>{t('hero.role')}</span>
            </div>

            <h1 className="hero-name">{t('hero.name')}</h1>
            <p className="hero-tagline">{t('hero.tagline')}</p>

            <div className="hero-buttons">
              <button onClick={() => scrollToSection('portfolio-preview')} className="btn btn-primary">
                {t('hero.myWork')}
              </button>
              <button onClick={() => scrollToSection('contact')} className="btn btn-secondary">
                {t('hero.contactMe')}
              </button>
            </div>

            <div className="hero-focus-strip">
              <span>{t('hero.badgeGraphic')}</span>
              <span className="focus-sep" aria-hidden="true">•</span>
              <span>{t('hero.badgeUiux')}</span>
              <span className="focus-sep" aria-hidden="true">•</span>
              <span>Figma</span>
              <span className="focus-sep" aria-hidden="true">•</span>
              <span>Branding</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="hero-visual"
          >
            <div className="hero-portrait-frame">
              <div className="hero-portrait-card">
                <img
                  src="http://localhost:5000/images/anmar.png"
                  alt={t('hero.name')}
                  className="hero-profile-img"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="section-header-center"
          >
            <h2 className="decorated-heading">{t('about.title')}</h2>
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
      </section>

      {/* Diploma Section */}
      <section id="diploma" className="section diploma-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="section-header-center diploma-header-block"
          >
            <span className="institution-badge">{t('diploma.institution')}</span>
            <h2>{t('diploma.title')}</h2>
          </motion.div>

          <div className="diploma-grid">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="diploma-main-col"
            >
              <div className="diploma-card diploma-description">
                <p className="diploma-desc">{t('diploma.description')}</p>
                <div className="diploma-support-row">
                  <span className="diploma-support-badge">{t('diploma.support')}</span>
                </div>
              </div>

              <div className="diploma-card diploma-learned">
                <h3>{t('diploma.learnedTitle')}</h3>
                <LearnedTabs />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              className="diploma-card diploma-carousel"
            >
              <div className="diploma-carousel-frame">
                <Carousel images={diplomaImages} height="400px" />
              </div>
              <p className="gallery-caption">{t('diploma.carouselCaption')}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Preview Section */}
      <section id="portfolio-preview" className="section portfolio-preview-section">
        <div className="container">
          <div className="section-header">
            <h2 className="decorated-heading">{t('portfolio.title')}</h2>
            <p className="section-desc">{t('portfolio.description')}</p>
          </div>
          <div className="portfolio-grid">
            {featuredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="view-more-container">
            <Link to="/portfolio" className="btn btn-primary btn-view-more">
              {t('portfolio.viewMore')}
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="section-header-center">
            <h2 className="decorated-heading">{t('contact.title')}</h2>
            <p>{t('contact.description')}</p>
          </div>

          <div className="contact-grid">
            {contactLinks.map((link, idx) => (
              <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="contact-card">
                <div className="icon-wrapper">{link.icon}</div>
                <div className="link-info">
                  <h3>{t(link.nameKey)}</h3>
                  <span>{link.detail}</span>
                </div>
              </a>
            ))}
          </div>

          <div className="freelance-platforms">
            <h3>{t('contact.freelanceProfiles')}</h3>
            <div className="platforms-grid">
               {freelanceLinks.map((link, idx) => (
                 <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="platform-card">
                   <FaLaptopCode size={20} />
                   <span>{t(link.nameKey)}</span>
                 </a>
               ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
