import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone, Sprout } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './Footer.css';

function Footer() {
  const { language, setLanguage } = useLanguage();

  return (
    <footer className="ks-footer">
      <div className="container">
        <div className="ks-footer__grid">
          <div>
            <Link to="/" className="ks-footer__brand">
              <span className="ks-footer__brand-icon" aria-hidden="true">
                <Sprout size={18} />
              </span>
              <span>KisanSetu</span>
            </Link>
            <p className="ks-footer__desc">
              Connecting Indian farmers directly with households and bulk buyers for fairer prices and fresher harvests.
            </p>
            <div className="ks-footer__contact">
              <span className="ks-footer__contact-item">
                <Mail size={14} aria-hidden="true" />
                support@kisansetu.demo
              </span>
              <span className="ks-footer__contact-item">
                <Phone size={14} aria-hidden="true" />
                +91 1800-000-0000 (Demo)
              </span>
              <span className="ks-footer__contact-item">
                <MapPin size={14} aria-hidden="true" />
                Pune, Maharashtra, India
              </span>
            </div>
          </div>

          <div>
            <h4 className="ks-footer__heading">Quick Links</h4>
            <ul className="ks-footer__list">
              <li><Link to="/" className="ks-footer__link">Home</Link></li>
              <li><Link to="/marketplace" className="ks-footer__link">Marketplace</Link></li>
              <li><Link to="/about" className="ks-footer__link">About Us</Link></li>
              <li><Link to="/login" className="ks-footer__link">Login</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="ks-footer__heading">Farmer Resources</h4>
            <ul className="ks-footer__list">
              <li><Link to="/register?role=farmer" className="ks-footer__link">Join as Farmer</Link></li>
              <li><Link to="/register?role=bulk" className="ks-footer__link">Bulk Buyers</Link></li>
              <li><Link to="/ai-insights" className="ks-footer__link">AI Insights (Preview)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="ks-footer__heading">Customer Support</h4>
            <ul className="ks-footer__list">
              <li><Link to="/marketplace" className="ks-footer__link">Browse Produce</Link></li>
              <li><Link to="/register" className="ks-footer__link">Create Account</Link></li>
              <li><a href="#how-it-works" className="ks-footer__link">How It Works</a></li>
            </ul>
          </div>
        </div>

        <div className="ks-footer__bottom">
          <span>&copy; {new Date().getFullYear()} KisanSetu. Demonstration prototype.</span>

          <div className="ks-footer__lang">
            <Globe size={14} aria-hidden="true" />
            <label htmlFor="footer-lang-select" className="sr-only">Language</label>
            <select
              id="footer-lang-select"
              className="ks-footer__lang-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी (Hindi)</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
