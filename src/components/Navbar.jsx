import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FiMenu, FiX, FiPhone } from 'react-icons/fi';

import './Navbar.css';

const NAV_LINKS = [
  { label: 'Главная', path: '/' },
  { label: 'Услуги', path: '/services' },
  { label: 'О нас', path: '/about' },
  { label: 'Проекты', path: '/projects' },
  { label: 'Контакты', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <div className="navbar__logo-icon">
              <span style={{fontFamily:'Montserrat,sans-serif',fontWeight:900,fontSize:'14px'}}>1С</span>
            </div>
            <div className="navbar__logo-text">
              <span className="navbar__logo-title">1С</span>
              <span className="navbar__logo-sub">Отдел автоматизации</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="navbar__links">
            {NAV_LINKS.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <div className="navbar__actions">
            <Link to="/contact" className="navbar__phone">
              <FiPhone size={15} />
              Заказать звонок
            </Link>
            <Link to="/contact" className="btn btn-primary navbar__cta">
              Оставить заявку
            </Link>
          </div>

          {/* Burger */}
          <button
            className="navbar__burger"
            onClick={() => setMobileOpen(true)}
            aria-label="Открыть меню"
          >
            <FiMenu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}>
        <div className="mobile-drawer__overlay" onClick={() => setMobileOpen(false)} />
        <div className="mobile-drawer__panel">
          <div className="mobile-drawer__head">
            <Link to="/" className="navbar__logo" onClick={() => setMobileOpen(false)}>
              <div className="navbar__logo-icon">
                <span style={{fontFamily:'Montserrat,sans-serif',fontWeight:900,fontSize:'14px'}}>1С</span>
              </div>
              <div className="navbar__logo-text">
                <span className="navbar__logo-title">1С</span>
                <span className="navbar__logo-sub">Отдел автоматизации</span>
              </div>
            </Link>
            <button className="mobile-drawer__close" onClick={() => setMobileOpen(false)}>
              <FiX size={24} />
            </button>
          </div>

          <nav className="mobile-drawer__nav">
            {NAV_LINKS.map(({ label, path }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                className={({ isActive }) =>
                  `mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`
                }
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="mobile-drawer__footer">
            <Link to="/contact" className="mobile-drawer__phone" onClick={() => setMobileOpen(false)}>
              <FiPhone size={16} />
              Заказать звонок
            </Link>
            <Link to="/contact" className="btn btn-primary" onClick={() => setMobileOpen(false)} style={{width:'100%', justifyContent:'center'}}>
              Оставить заявку
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
