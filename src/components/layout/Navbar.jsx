import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Globe, Menu, Sprout, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Marketplace', to: '/marketplace' },
  { label: 'For Farmers', to: '/register?role=farmer' },
  { label: 'Bulk Buyers', to: '/register?role=bulk' },
  { label: 'About Us', to: '/about' },
];

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const location = useLocation();
  const langRef = useRef(null);

  const currentLangLabel =
    LANGUAGES.find((item) => item.code === language)?.code.toUpperCase() || 'EN';

  const closeMobileMenu = () => setMobileOpen(false);

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setLangOpen(false);
      }
    };

    const handleClickOutside = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setLangOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isLinkActive = (to) => {
    if (to.includes('?')) {
      return `${location.pathname}${location.search}` === to;
    }
    return location.pathname === to && !location.search;
  };

  return (
    <header className="ks-navbar">
      <div className="container ks-navbar__inner">
        <Link to="/" className="ks-navbar__brand" aria-label="KisanSetu Home">
          <span className="ks-navbar__brand-icon" aria-hidden="true">
            <Sprout size={20} strokeWidth={2.2} />
          </span>
          <span>KisanSetu</span>
        </Link>

        <nav aria-label="Primary Navigation">
          <ul className="ks-navbar__links">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={() =>
                    `ks-navbar__link ${
                      isLinkActive(item.to) ? 'ks-navbar__link--active' : ''
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ks-navbar__actions">
          <div className="ks-lang" ref={langRef}>
            <button
              type="button"
              className="ks-lang__trigger"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label="Select language"
            >
              <Globe size={16} aria-hidden="true" />
              <span>{currentLangLabel}</span>
              <ChevronDown size={14} aria-hidden="true" />
            </button>

            {langOpen && (
              <div className="ks-lang__menu" role="listbox" aria-label="Language options">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    role="option"
                    aria-selected={language === lang.code}
                    className={`ks-lang__option ${
                      language === lang.code ? 'ks-lang__option--active' : ''
                    }`}
                    onClick={() => {
                      setLanguage(lang.code);
                      setLangOpen(false);
                    }}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link to="/login" className="ks-navbar__login-btn">
            Login
          </Link>
          <Link to="/register" className="ks-navbar__cta-btn">
            Get Started
          </Link>
        </div>

        <button
          type="button"
          className="ks-navbar__toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            className="ks-mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
          >
            <div className="container ks-mobile-menu__inner">
              <ul className="ks-mobile-menu__links">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={closeMobileMenu}
                      className={() =>
                        `ks-mobile-menu__link ${
                          isLinkActive(item.to) ? 'ks-mobile-menu__link--active' : ''
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="ks-mobile-menu__footer">
                <div className="ks-lang">
                  <button
                    type="button"
                    className="ks-lang__trigger"
                    onClick={() => setLangOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={langOpen}
                    aria-label="Select language"
                  >
                    <Globe size={16} aria-hidden="true" />
                    <span>{currentLangLabel}</span>
                    <ChevronDown size={14} aria-hidden="true" />
                  </button>

                  {langOpen && (
                    <div className="ks-lang__menu" role="listbox" aria-label="Language options">
                      {LANGUAGES.map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          role="option"
                          aria-selected={language === lang.code}
                          className={`ks-lang__option ${
                            language === lang.code ? 'ks-lang__option--active' : ''
                          }`}
                          onClick={() => {
                            setLanguage(lang.code);
                            setLangOpen(false);
                          }}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="ks-mobile-menu__buttons">
                  <Link
                    to="/login"
                    className="ks-navbar__login-btn"
                    onClick={closeMobileMenu}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="ks-navbar__cta-btn"
                    onClick={closeMobileMenu}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
