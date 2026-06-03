import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './Projects.css';

const PROJECTS = [
  { id: 1, title: 'ERP для производственного предприятия', category: 'ERP', industry: 'Производство', duration: '4 месяца', users: '120 пользователей', result: 'Сокращение времени отчётности на 80%', desc: 'Внедрили 1С:ERP с нуля: производство, склад, финансы. Настроили обмены с оборудованием и банковскими системами.', tags: ['1С:ERP', 'Производство', 'Интеграция'], color: '#FFDD00' },
  { id: 2, title: 'Бухгалтерия для строительной компании', category: 'Бухгалтерия', industry: 'Строительство', duration: '2 месяца', users: '25 пользователей', result: 'Закрытие месяца за 1 рабочий день', desc: 'Перевели учёт из таблиц в 1С:Бухгалтерию. Настроили учёт строительных объектов и раздельный учёт по проектам.', tags: ['1С:Бухгалтерия', 'Строительство'], color: '#E31E24' },
  { id: 3, title: 'Интеграция 1С с интернет-магазином', category: 'Интеграция', industry: 'Торговля', duration: '3 недели', users: '40 пользователей', result: 'Автосинхронизация остатков с сайтом', desc: 'Интегрировали 1С с интернет-магазином. Остатки, цены и заказы синхронизируются в реальном времени.', tags: ['Интеграция', 'E-commerce', 'API'], color: '#FFDD00' },
  { id: 4, title: '1С:ЗУП для медицинского центра', category: 'ЗУП', industry: 'Медицина', duration: '6 недель', users: '200 сотрудников', result: 'Полная автоматизация расчёта зарплаты', desc: 'Внедрили 1С:ЗУП для кадрового учёта и расчёта зарплаты. Настроили сменный график, надбавки и кадровую отчётность.', tags: ['1С:ЗУП', 'Медицина', 'HR'], color: '#E31E24' },
  { id: 5, title: 'ERP + CRM для автодилера', category: 'ERP', industry: 'Автомобили', duration: '5 месяцев', users: '85 пользователей', result: 'Рост продаж на 35% за квартал', desc: 'Комплексное внедрение ERP для продаж, сервиса, запчастей и CRM. Настроили полную историю по каждому клиенту.', tags: ['1С:ERP', 'CRM', 'Автомобили'], color: '#FFDD00' },
  { id: 6, title: 'Склад и бухгалтерия для логистики', category: 'Бухгалтерия', industry: 'Логистика', duration: '3 месяца', users: '60 пользователей', result: 'Потери на складе снижены на 90%', desc: 'Автоматизировали складской учёт продуктов питания с учётом сроков годности, партий и маркировки.', tags: ['Склад', 'Бухгалтерия', 'Логистика'], color: '#E31E24' },
];

const CATEGORIES = ['Все', 'ERP', 'Бухгалтерия', 'ЗУП', 'Интеграция'];

export default function Projects() {
  const [active, setActive] = useState('Все');
  useEffect(() => { document.title = '1С — Наши проекты'; }, []);

  const filtered = active === 'Все' ? PROJECTS : PROJECTS.filter(p => p.category === active);

  return (
    <div className="projects-page">
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link><span>/</span><span>Проекты</span>
          </div>
          <div className="badge badge-yellow" style={{marginBottom:'20px'}}>Портфолио</div>
          <h1>Наши <span style={{color:'var(--yellow)'}}>успешные</span><br />проекты</h1>
          <p>Более 200 внедрений в различных отраслях — от торговли до промышленности</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Filter */}
          <div className="projects-filter">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`projects-filter__btn ${active === cat ? 'projects-filter__btn--active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="projects-grid">
            {filtered.map(p => (
              <div key={p.id} className="project-card" style={{'--accent': p.color}}>
                <div className="project-card__head">
                  <div className="project-card__category" style={{background: p.color, color: p.color === '#FFDD00' ? '#111' : '#fff'}}>
                    {p.category}
                  </div>
                  <div className="project-card__industry">{p.industry}</div>
                </div>
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__desc">{p.desc}</p>
                <div className="project-card__result">
                  <span>📈</span>
                  <strong>{p.result}</strong>
                </div>
                <div className="project-card__meta">
                  <div><span>⏱</span> {p.duration}</div>
                  <div><span>👥</span> {p.users}</div>
                </div>
                <div className="project-card__tags">
                  {p.tags.map(t => <span key={t} className="project-card__tag">{t}</span>)}
                </div>
              </div>
            ))}
          </div>

          <div style={{textAlign:'center', marginTop:'60px'}}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              Обсудить ваш проект <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
