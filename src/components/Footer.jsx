import React from 'react';
import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { SiTelegram } from 'react-icons/si';
import { FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import './Footer.css';

const SERVICES = [
  'Бухгалтерский и налоговый учёт',
  'Управление торговлей',
  'Управление производством',
  'Персонал и зарплата',
  'Бюджетирование и финансы',
  'Документооборот',
];

const COMPANY_LINKS = [
  { label: 'О нас', path: '/about' },
  { label: 'Наши проекты', path: '/projects' },
  { label: 'Услуги', path: '/services' },
  { label: 'Контакты', path: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      {/* Top CTA Strip */}
      <div className="footer__cta-strip">
        <div className="container footer__cta-inner">
          <div>
            <h3>Готовы автоматизировать ваш бизнес?</h3>
            <p>Свяжитесь с нами — получите бесплатную консультацию</p>
          </div>
          <Link to="/contact" className="btn btn-primary btn-lg">
            Получить консультацию <FiArrowRight />
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="footer__main">
        <div className="container footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <Link to="/" className="navbar__logo" style={{marginBottom: '20px', display:'flex'}}>
              <div className="navbar__logo-icon">
                <span style={{fontFamily:'Montserrat,sans-serif',fontWeight:900,fontSize:'14px'}}>1С</span>
              </div>
              <div className="navbar__logo-text">
                <span className="navbar__logo-title">1С</span>
                <span className="navbar__logo-sub" style={{color:'rgba(255,255,255,0.5)'}}>Отдел автоматизации</span>
              </div>
            </Link>
            <p className="footer__brand-desc">
              Автоматизация учёта, управления, отчётности и документооборота на базе платформы 1С. Более 10 лет успешных внедрений.
            </p>
            <div className="footer__socials">
              <a href="#" className="footer__social" aria-label="Telegram"><SiTelegram /></a>
              <a href="#" className="footer__social" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" className="footer__social" aria-label="LinkedIn"><FaLinkedinIn /></a>
            </div>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4 className="footer__col-title">Услуги</h4>
            <ul className="footer__list">
              {SERVICES.map(s => (
                <li key={s}>
                  <Link to="/services" className="footer__list-link">
                    <FiArrowRight size={12} /> {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer__col">
            <h4 className="footer__col-title">Компания</h4>
            <ul className="footer__list">
              {COMPANY_LINKS.map(({ label, path }) => (
                <li key={path}>
                  <Link to={path} className="footer__list-link">
                    <FiArrowRight size={12} /> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div className="footer__col">
            <h4 className="footer__col-title">Контакты</h4>
            <ul className="footer__contacts">
              <li>
                <FiPhone className="footer__contact-icon" />
                <Link to="/contact">Заказать звонок</Link>
              </li>
              <li>
                <FiMail className="footer__contact-icon" />
                <a href="mailto:info@1c-auto.com">info@1c-auto.com</a>
              </li>
              <li>
                <FiMapPin className="footer__contact-icon" />
                <span>Онлайн и в офисе по договорённости</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} 1С Отдел автоматизации. Все права защищены.</p>
          <p>Разработано с ❤️ для вашего бизнеса</p>
        </div>
      </div>
    </footer>
  );
}
