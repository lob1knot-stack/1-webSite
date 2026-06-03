import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight, FiCheckCircle, FiPlay, FiAward,
  FiUsers, FiClock, FiStar, FiFileText
} from 'react-icons/fi';
import {
  MdOutlineIntegrationInstructions, MdOutlineSupportAgent,
  MdOutlineSchool, MdOutlineAccountBalance
} from 'react-icons/md';
import { HiOutlineChip } from 'react-icons/hi';
import './Home.css';

const STATS = [
  { value: '200+', label: 'Успешных проектов', icon: <FiAward /> },
  { value: '10+', label: 'Лет на рынке', icon: <FiClock /> },
  { value: '500+', label: 'Настроенных процессов', icon: <FiUsers /> },
  { value: '98%', label: 'Проектов в срок', icon: <FiStar /> },
];

const SERVICES = [
  { icon: <MdOutlineAccountBalance size={32} />, title: 'Бухгалтерский и налоговый учёт', desc: 'Главная книга, расчёты с контрагентами, основные средства, ТМЦ, НДС, прибыль и регламентированная отчётность.', color: '#FFDD00' },
  { icon: <HiOutlineChip size={32} />, title: 'Управление торговлей', desc: 'Закупки, продажи, склад, ценообразование, CRM, заказы клиентов и контроль взаиморасчётов.', color: '#E31E24' },
  { icon: <FiUsers size={32} />, title: 'Персонал и зарплата', desc: 'Кадровый учёт, расчёт зарплаты, отпусков и больничных, отчётность для социальных фондов.', color: '#FFDD00' },
  { icon: <MdOutlineIntegrationInstructions size={32} />, title: 'Производство и себестоимость', desc: 'Планирование производства, учёт затрат, выпуск продукции и расчёт фактической себестоимости.', color: '#E31E24' },
  { icon: <MdOutlineSupportAgent size={32} />, title: 'Финансы и бюджетирование', desc: 'План-факт по доходам и расходам, контроль бюджетов, движение денежных средств и финансовый анализ.', color: '#FFDD00' },
  { icon: <MdOutlineSchool size={32} />, title: 'Документооборот', desc: 'Электронные документы, маршруты согласования, контроль исполнения и единое хранилище данных.', color: '#E31E24' },
];

const WHY_US = [
  'Комплексная автоматизация учёта и управления',
  'Актуальные данные для руководства и сотрудников',
  'Меньше ручных операций и ошибок',
  'Отчёты для законодательства и внутреннего анализа',
  'Гибкие настройки под отрасль и масштаб компании',
  'Поддержка пользователей после запуска',
];

const REPORT_GROUPS = [
  { title: 'Регламентированные отчёты', desc: 'Баланс, отчёт о финансовых результатах, декларации по НДС, прибыли, имуществу, расчёты по взносам, формы фондов и статистика.' },
  { title: 'Управленческая аналитика', desc: 'Продажи, закупки, складские остатки, движение товаров, дебиторская и кредиторская задолженность, план-факт по финансам.' },
  { title: 'Отчёты по персоналу и производству', desc: 'Штатное расписание, расчётные листки, отпуска, больничные, выпуск продукции, себестоимость и анализ затрат.' },
];

const PROCESS = [
  { num: '01', title: 'Анализ', desc: 'Изучаем бизнес-процессы и потребности вашей компании.' },
  { num: '02', title: 'Проектирование', desc: 'Разрабатываем техническое задание и план внедрения.' },
  { num: '03', title: 'Внедрение', desc: 'Настраиваем систему, переносим данные, тестируем.' },
  { num: '04', title: 'Запуск', desc: 'Обучаем сотрудников и обеспечиваем поддержку старта.' },
];

export default function Home() {
  useEffect(() => {
    document.title = '1С Отдел автоматизации — Главная';
  }, []);

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg-pattern" />
        <div className="hero__glow hero__glow--1" />
        <div className="hero__glow hero__glow--2" />

        <div className="container hero__inner">
          <div className="hero__content">
            <div className="badge badge-yellow hero__badge">
              <FiAward size={14} /> Официальный партнёр 1С
            </div>
            <h1 className="hero__title">
              1С:Предприятие<br />для учёта и управления<br />
              <span className="hero__title-accent">на платформе 1С</span>
            </h1>
            <p className="hero__desc">
              Систематизируем данные, ускоряем бизнес-процессы, уменьшаем ошибки
              и даём руководству актуальные отчёты для принятия решений.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Бесплатная консультация <FiArrowRight />
              </Link>
              <Link to="/projects" className="btn btn-outline-white btn-lg">
                <FiPlay size={16} /> Наши проекты
              </Link>
            </div>
            <div className="hero__trust">
              {WHY_US.slice(0, 3).map(item => (
                <div key={item} className="hero__trust-item">
                  <FiCheckCircle className="hero__trust-icon" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__card hero__card--main">
              <div className="hero__card-header">
                <span className="hero__card-dot hero__card-dot--red" />
                <span className="hero__card-dot hero__card-dot--yellow" />
                <span className="hero__card-dot hero__card-dot--green" />
                <span className="hero__card-label">1С:ERP — Дашборд</span>
              </div>
              <div className="hero__card-body">
                <div className="hero__metric">
                  <span className="hero__metric-label">Выручка / месяц</span>
                  <span className="hero__metric-value">4 820 заказов</span>
                  <span className="hero__metric-change hero__metric-change--up">↑ +23%</span>
                </div>
                <div className="hero__bars">
                  {[65, 80, 55, 90, 72, 88, 95].map((h, i) => (
                    <div key={i} className="hero__bar-wrap">
                      <div className="hero__bar" style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} />
                    </div>
                  ))}
                </div>
                <div className="hero__card-stats">
                  <div className="hero__mini-stat"><span>Заказы</span><strong>1 243</strong></div>
                  <div className="hero__mini-stat"><span>Склад</span><strong>98.2%</strong></div>
                  <div className="hero__mini-stat"><span>Персонал</span><strong>87</strong></div>
                </div>
              </div>
            </div>
            <div className="hero__card hero__card--notification">
              <FiCheckCircle className="hero__notif-icon" />
              <div><strong>Отчёт сформирован</strong><p>Квартальный баланс готов</p></div>
            </div>
            <div className="hero__card hero__card--badge">
              <div className="hero__cert-logo"><FiAward /></div>
              <div><strong>Сертифицированный</strong><p>Партнёр 1С</p></div>
            </div>
          </div>
        </div>

        <div className="hero__scroll">
          <div className="hero__scroll-mouse"><div className="hero__scroll-dot" /></div>
          <span>Прокрутите вниз</span>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {STATS.map(({ value, label, icon }) => (
              <div key={label} className="stat-card">
                <div className="stat-card__icon">{icon}</div>
                <div className="stat-card__value">{value}</div>
                <div className="stat-card__label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <div className="badge badge-yellow" style={{margin:'0 auto 16px'}}>Наши услуги</div>
            <h2>Полный спектр решений на базе <span className="text-red">1С</span></h2>
            <div className="divider" />
            <p>1С помогает связать учёт, торговлю, производство, финансы, персонал и документы в единую систему</p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <div key={s.title} className="service-card" style={{'--card-accent': s.color}}>
                <div className="service-card__icon">{s.icon}</div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.desc}</p>
                <Link to="/services" className="service-card__link">Подробнее <FiArrowRight /></Link>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center', marginTop:'48px'}}>
            <Link to="/services" className="btn btn-outline btn-lg">Все услуги <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* REPORTS */}
      <section className="section reports-section">
        <div className="container">
          <div className="section-header">
            <div className="badge badge-red" style={{margin:'0 auto 16px'}}>Отчёты в 1С</div>
            <h2>Данные для контроля, анализа и сдачи отчётности</h2>
            <div className="divider" />
            <p>Практически любая информация, введённая в 1С, может быть представлена в виде отчёта с группировками, отборами и сортировками.</p>
          </div>
          <div className="report-groups">
            {REPORT_GROUPS.map((report) => (
              <div key={report.title} className="report-group">
                <div className="report-group__icon"><FiFileText /></div>
                <h3>{report.title}</h3>
                <p>{report.desc}</p>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center', marginTop:'40px'}}>
            <Link to="/services" className="btn btn-outline btn-lg">Посмотреть подробнее <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="why-section">
        <div className="container why-inner">
          <div className="why-content">
            <div className="badge badge-red" style={{marginBottom:'16px'}}>Почему мы?</div>
            <h2>Что даёт<br />автоматизация 1С</h2>
            <div className="divider divider-left" />
            <p style={{color:'rgba(255,255,255,0.7)', marginBottom:'32px', fontSize:'1.05rem', lineHeight:1.8}}>
              Мы не просто внедряем программы — мы строим цифровую инфраструктуру для роста вашего бизнеса.
            </p>
            <ul className="why-list">
              {WHY_US.map(item => (
                <li key={item} className="why-list__item">
                  <FiCheckCircle className="why-list__icon" />{item}
                </li>
              ))}
            </ul>
            <Link to="/about" className="btn btn-primary btn-lg" style={{marginTop:'32px'}}>
              Узнать о нас <FiArrowRight />
            </Link>
          </div>
          <div className="why-visual">
            <div className="why-circle why-circle--outer">
              <div className="why-circle why-circle--mid">
                <div className="why-circle why-circle--inner">
                  <div className="why-center">
                    <span className="why-center__num">10+</span>
                    <span className="why-center__label">лет опыта</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section process-section">
        <div className="container">
          <div className="section-header">
            <div className="badge badge-yellow" style={{margin:'0 auto 16px'}}>Как мы работаем</div>
            <h2>4 шага к <span className="text-red">автоматизации</span></h2>
            <div className="divider" />
            <p>Отработанная методология внедрения, которая гарантирует результат в срок</p>
          </div>
          <div className="process-steps">
            {PROCESS.map((step) => (
              <div key={step.num} className="process-step">
                <div className="process-step__num">{step.num}</div>
                <div className="process-step__connector" />
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="home-cta">
        <div className="home-cta__bg" />
        <div className="container home-cta__inner">
          <div className="home-cta__content">
            <h2>Готовы начать автоматизацию?</h2>
            <p>Оставьте заявку — мы свяжемся с вами в течение 30 минут и ответим на все вопросы</p>
          </div>
          <div className="home-cta__actions">
            <Link to="/contact" className="btn btn-primary btn-lg">Оставить заявку <FiArrowRight /></Link>
            <Link to="/contact" className="btn btn-outline-white btn-lg">Заказать звонок</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
