import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiFileText, FiTrendingUp, FiUsers } from 'react-icons/fi';
import { MdOutlineAccountBalance, MdOutlineIntegrationInstructions, MdOutlineSupportAgent, MdOutlineSchool } from 'react-icons/md';
import { HiOutlineChip } from 'react-icons/hi';
import './Services.css';

const SERVICES = [
  {
    id: 'accounting',
    icon: <MdOutlineAccountBalance size={40} />,
    title: '1С:Бухгалтерия',
    subtitle: 'Автоматизация бухгалтерского и налогового учёта',
    desc: 'Ведение главной книги, расчётов с контрагентами, основных средств, товарно-материальных ценностей, НДС и прибыли в единой базе.',
    features: ['Главная книга', 'Расчёты с контрагентами', 'Основные средства и ТМЦ', 'НДС и налог на прибыль', 'Регламентированная отчётность', 'Электронный документооборот'],
    price: 'по запросу',
    color: '#FFDD00',
  },
  {
    id: 'erp',
    icon: <HiOutlineChip size={40} />,
    title: '1С:ERP',
    subtitle: 'Комплексная автоматизация учёта и управления',
    desc: 'Единая система для производственных, торговых и финансовых процессов: планирование, контроль операций, анализ затрат и управленческая отчётность.',
    features: ['Планирование производства', 'Учёт затрат', 'Расчёт себестоимости', 'Закупки и продажи', 'Складской учёт', 'Финансовый анализ'],
    price: 'по проекту',
    color: '#E31E24',
  },
  {
    id: 'zup',
    icon: <FiUsers size={40} />,
    title: '1С:ЗУП',
    subtitle: 'Зарплата, кадры и HR-аналитика',
    desc: 'Кадровый учёт, расчёт заработной платы, отпусков и больничных, подготовка отчётности для социальных фондов и анализ кадрового состава.',
    features: ['Расчёт заработной платы', 'Кадровый учёт', 'Штатное расписание', 'Отпуска и больничные', 'Расчётные листки', 'Отчётность в фонды'],
    price: 'по запросу',
    color: '#FFDD00',
  },
  {
    id: 'integration',
    icon: <MdOutlineIntegrationInstructions size={40} />,
    title: 'Управление торговлей',
    subtitle: 'Закупки, продажи, склад и CRM',
    desc: 'Автоматизация торгового контура: от заявок и заказов до движения товаров, ценообразования, клиентской базы и взаиморасчётов.',
    features: ['Закупки и поставщики', 'Продажи и заказы', 'Складские остатки', 'Ценообразование', 'CRM и клиенты', 'Дебиторская задолженность'],
    price: 'по задаче',
    color: '#E31E24',
  },
  {
    id: 'support',
    icon: <MdOutlineSupportAgent size={40} />,
    title: 'Бюджетирование',
    subtitle: 'Планирование и финансовый контроль',
    desc: 'Настраиваем планирование доходов и расходов, контроль исполнения бюджетов, анализ движения денежных средств и финансового состояния компании.',
    features: ['План-факт анализ', 'Бюджеты доходов и расходов', 'Движение денежных средств', 'Взаиморасчёты', 'Оборотно-сальдовая ведомость', 'Анализ счетов'],
    price: 'ежемесячно',
    color: '#FFDD00',
  },
  {
    id: 'training',
    icon: <MdOutlineSchool size={40} />,
    title: 'Документооборот',
    subtitle: 'Согласования и электронные документы',
    desc: 'Организуем управление электронными документами, маршруты согласований, контроль исполнительской дисциплины и удобный поиск информации.',
    features: ['Электронные документы', 'Маршруты согласования', 'Контроль исполнения', 'История изменений', 'Поиск и хранение', 'Интеграции с учётом'],
    price: 'по запросу',
    color: '#E31E24',
  },
];

const REPORTS = [
  {
    type: 'Регламентированные отчёты',
    icon: <FiFileText />,
    text: 'Обязательная отчётность для государственных органов и фондов.',
    items: [
      'Бухгалтерский баланс, отчёт о финансовых результатах, отчёт о движении денежных средств',
      'Декларации по НДС, налогу на прибыль и другим обязательным платежам',
      'Расчёты по страховым взносам, формы социальных фондов, статистическая отчётность',
    ],
  },
  {
    type: 'Управленческие и аналитические отчёты',
    icon: <FiTrendingUp />,
    text: 'Гибкая аналитика для руководителей, бухгалтерии, продаж, склада, закупок, HR и производства.',
    items: [
      'Продажи по товарам, клиентам, менеджерам и регионам, валовая прибыль, рентабельность, ABC/XYZ-анализ',
      'Закупки по поставщикам и товарам, кредиторская задолженность, контроль поставок',
      'Остатки и движение товаров, оборачиваемость запасов, доходы и расходы, план-факт ДДС',
      'Штатное расписание, своды начислений, отпуска, больничные, выпуск продукции и себестоимость',
    ],
  },
];

export default function Services() {
  useEffect(() => { document.title = '1С — Услуги'; }, []);

  return (
    <div className="services-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link>
            <span>/</span>
            <span>Услуги</span>
          </div>
          <div className="badge badge-yellow" style={{marginBottom:'20px'}}>Наши услуги</div>
          <h1>1С:Предприятие для<br />учёта, управления и отчётности</h1>
          <p>Систематизируйте информацию, ускорьте бизнес-процессы, уменьшите количество ошибок и получайте актуальные данные для решений.</p>
        </div>
      </section>

      {/* Services List */}
      <section className="section">
        <div className="container">
          <div className="services-list">
            {SERVICES.map((s, i) => (
              <div key={s.id} className={`service-item ${i % 2 !== 0 ? 'service-item--reverse' : ''}`}>
                <div className="service-item__visual" style={{'--accent': s.color}}>
                  <div className="service-item__icon-wrap">
                    {s.icon}
                  </div>
                  <div className="service-item__price-tag">
                    <span className="service-item__price-label">Формат</span>
                    <strong>{s.price}</strong>
                  </div>
                </div>
                <div className="service-item__content">
                  <div className="badge" style={{background: s.color, color: s.color === '#FFDD00' ? '#111' : '#fff', marginBottom:'16px'}}>
                    {s.subtitle}
                  </div>
                  <h2 className="service-item__title">{s.title}</h2>
                  <p className="service-item__desc">{s.desc}</p>
                  <ul className="service-item__features">
                    {s.features.map(f => (
                      <li key={f}>
                        <FiCheckCircle style={{color: s.color === '#FFDD00' ? 'var(--yellow-dark)' : 'var(--red)'}} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn btn-primary">
                    Заказать услугу <FiArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reports */}
      <section className="section reports-detail-section">
        <div className="container">
          <div className="section-header">
            <div className="badge badge-red" style={{margin:'0 auto 16px'}}>Отчётность и аналитика</div>
            <h2>Какие отчёты можно получить в 1С</h2>
            <div className="divider" />
            <p>Отчёты в 1С помогают выполнять требования законодательства и анализировать бизнес по любым разрезам учёта.</p>
          </div>
          <div className="reports-detail-grid">
            {REPORTS.map(report => (
              <article key={report.type} className="reports-detail-card">
                <div className="reports-detail-card__head">
                  <div className="reports-detail-card__icon">{report.icon}</div>
                  <div>
                    <h3>{report.type}</h3>
                    <p>{report.text}</p>
                  </div>
                </div>
                <ul>
                  {report.items.map(item => (
                    <li key={item}>
                      <FiCheckCircle />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="reports-note">
            Пользователь может настраивать группировки, отборы и сортировки, а с помощью Системы компоновки данных получать отчёты под конкретные задачи компании.
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div className="container services-cta__inner">
          <h2>Не нашли нужную услугу?</h2>
          <p>Свяжитесь с нами — мы разработаем индивидуальное решение под ваши задачи</p>
          <Link to="/contact" className="btn btn-primary btn-lg">
            Обсудить проект <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
