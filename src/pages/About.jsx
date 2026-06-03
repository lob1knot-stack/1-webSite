import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiAward, FiUsers, FiTrendingUp } from 'react-icons/fi';
import './About.css';

const EXPERTISE = [
  { title: 'Аналитика', desc: 'Описание процессов, требований и отчётности до начала внедрения.', exp: 'Учёт', cert: 'СКД' },
  { title: 'Разработка', desc: 'Настройка конфигураций, доработки, обмены и интеграции.', exp: '1С', cert: 'API' },
  { title: 'Бухгалтерия', desc: 'Регламентированный учёт, налоги, закрытие периодов и отчётность.', exp: 'Учёт', cert: 'Отчёты' },
  { title: 'Торговля', desc: 'Продажи, закупки, склад, CRM и взаиморасчёты с контрагентами.', exp: 'CRM', cert: 'Склад' },
  { title: 'Зарплата', desc: 'Кадровый учёт, начисления, удержания, отпуска и больничные.', exp: 'HR', cert: 'ЗУП' },
  { title: 'Поддержка', desc: 'Обновления, консультации пользователей и сопровождение после запуска.', exp: 'SLA', cert: 'Helpdesk' },
];

const MILESTONES = [
  { year: '2014', title: 'Основание отдела', desc: 'Создан отдел автоматизации в составе 3 специалистов.' },
  { year: '2016', title: 'Первые 50 проектов', desc: 'Успешно внедрили 1С на 50 предприятиях разных отраслей.' },
  { year: '2019', title: 'Статус партнёра 1С', desc: 'Получили статус официального партнёра фирмы «1С».' },
  { year: '2021', title: '200 внедрений', desc: 'Количество завершённых проектов превысило 200.' },
  { year: '2024', title: 'Лидер рынка', desc: 'Признаны надёжным партнёром в сфере автоматизации бизнеса.' },
];

const VALUES = [
  { icon: <FiCheckCircle />, title: 'Качество', desc: 'Не сдаём проекты, пока не убедимся в их безупречной работе.' },
  { icon: <FiAward />, title: 'Экспертность', desc: 'Только сертифицированные специалисты с реальным опытом.' },
  { icon: <FiUsers />, title: 'Партнёрство', desc: 'Мы не подрядчик — мы долгосрочный IT-партнёр вашего бизнеса.' },
  { icon: <FiTrendingUp />, title: 'Результат', desc: 'Измеримый эффект от каждого проекта, зафиксированный в договоре.' },
];

export default function About() {
  useEffect(() => { document.title = '1С — О нас'; }, []);

  return (
    <div className="about-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link><span>/</span><span>О нас</span>
          </div>
          <div className="badge badge-yellow" style={{marginBottom:'20px'}}>О компании</div>
          <h1>10 лет строим <span style={{color:'var(--yellow)'}}>цифровое</span><br />будущее бизнеса</h1>
          <p>Профессиональный отдел автоматизации с командой сертифицированных специалистов</p>
        </div>
      </section>

      {/* Mission */}
      <section className="section about-mission">
        <div className="container about-mission__inner">
          <div className="about-mission__content">
            <div className="badge badge-yellow" style={{marginBottom:'16px'}}>Наша миссия</div>
            <h2>Делаем бизнес<br />эффективнее через<br /><span className="text-red">автоматизацию</span></h2>
            <div className="divider divider-left" />
            <p>Мы верим, что каждое предприятие заслуживает современных инструментов управления. Наша задача — сделать мощные возможности платформы 1С доступными и понятными для вашего бизнеса.</p>
            <p style={{marginTop:'16px'}}>За 10 лет мы накопили уникальный опыт работы с предприятиями всех отраслей — от небольших торговых компаний до крупных производственных холдингов.</p>
            <Link to="/contact" className="btn btn-primary" style={{marginTop:'32px'}}>
              Начать сотрудничество <FiArrowRight />
            </Link>
          </div>
          <div className="about-mission__stats">
            {[
              { val: '200+', label: 'Проектов', color: 'var(--yellow)' },
              { val: '500+', label: 'Процессов', color: 'var(--red)' },
              { val: '15', label: 'Специалистов', color: 'var(--yellow)' },
              { val: '98%', label: 'Довольных', color: 'var(--red)' },
            ].map(({ val, label, color }) => (
              <div key={label} className="about-stat" style={{'--c': color}}>
                <div className="about-stat__val">{val}</div>
                <div className="about-stat__label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section about-values">
        <div className="container">
          <div className="section-header">
            <div className="badge badge-red" style={{margin:'0 auto 16px'}}>Наши ценности</div>
            <h2>Принципы, которыми мы <span style={{color:'var(--yellow-dark)'}}>руководствуемся</span></h2>
            <div className="divider" />
          </div>
          <div className="values-grid">
            {VALUES.map(({ icon, title, desc }) => (
              <div key={title} className="value-card">
                <div className="value-card__icon">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section about-timeline">
        <div className="container">
          <div className="section-header">
            <div className="badge badge-yellow" style={{margin:'0 auto 16px'}}>История</div>
            <h2>Наш путь к <span className="text-red">лидерству</span></h2>
            <div className="divider" />
          </div>
          <div className="timeline">
            {MILESTONES.map((m, i) => (
              <div key={m.year} className={`timeline-item ${i % 2 === 0 ? '' : 'timeline-item--right'}`}>
                <div className="timeline-item__dot" />
                <div className="timeline-item__card">
                  <div className="timeline-item__year">{m.year}</div>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                </div>
              </div>
            ))}
            <div className="timeline__line" />
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section about-team">
        <div className="container">
          <div className="section-header">
            <div className="badge badge-red" style={{margin:'0 auto 16px'}}>Экспертиза</div>
            <h2>Компетенции для <span style={{color:'var(--yellow-dark)'}}>внедрения 1С</span></h2>
            <div className="divider" />
            <p>Закрываем ключевые задачи внедрения: от анализа и настройки до отчётности и поддержки</p>
          </div>
          <div className="team-grid">
            {EXPERTISE.map(({ title, desc, exp, cert }) => (
              <div key={title} className="team-card">
                <div className="team-card__avatar">
                  {title.slice(0, 2).toUpperCase()}
                </div>
                <h3 className="team-card__name">{title}</h3>
                <p className="team-card__role">{desc}</p>
                <div className="team-card__meta">
                  <span className="team-card__badge team-card__badge--yellow">{exp}</span>
                  <span className="team-card__badge team-card__badge--red">{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
