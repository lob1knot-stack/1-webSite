import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend, FiCheckCircle } from 'react-icons/fi';
import './Contact.css';

const CONTACT_INFO = [
  { icon: <FiPhone />, label: 'Связь', value: 'Заказать обратный звонок', href: null },
  { icon: <FiMail />, label: 'Email', value: 'info@1c-auto.com', href: 'mailto:info@1c-auto.com' },
  { icon: <FiMapPin />, label: 'Формат работы', value: 'Онлайн и в офисе по договорённости', href: null },
  { icon: <FiClock />, label: 'Режим работы', value: 'Пн-Пт: 9:00 – 18:00', href: null },
];

const SERVICES_LIST = [
  'Бухгалтерский и налоговый учёт',
  'Управление торговлей',
  'Управление производством',
  'Персонал и зарплата',
  'Бюджетирование и финансовый анализ',
  'Документооборот',
  'Регламентированные отчёты',
  'Управленческая аналитика'
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => { document.title = '1С — Контакты'; }, []);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="breadcrumbs">
            <Link to="/">Главная</Link><span>/</span><span>Контакты</span>
          </div>
          <div className="badge badge-yellow" style={{marginBottom:'20px'}}>Связаться с нами</div>
          <h1>Получите <span style={{color:'var(--yellow)'}}>бесплатную</span><br />консультацию</h1>
          <p>Подскажем, как автоматизировать учёт, управление и отчётность в вашей компании</p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-inner">
          {/* Form */}
          <div className="contact-form-wrap">
            <h2>Оставить заявку</h2>
            <p className="contact-form-sub">Заполните форму — мы свяжемся с вами и ответим на все вопросы</p>

            {sent ? (
              <div className="contact-success">
                <div className="contact-success__icon"><FiCheckCircle /></div>
                <h3>Заявка отправлена!</h3>
                <p>Мы свяжемся с вами в течение 30 минут.</p>
                <button className="btn btn-primary" onClick={() => { setSent(false); setForm({ name:'', phone:'', email:'', service:'', message:'' }); }}>
                  Отправить ещё
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Ваше имя *</label>
                    <input id="name" name="name" type="text" placeholder="Иван Иванов" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Телефон *</label>
                    <input id="phone" name="phone" type="tel" placeholder="Ваш номер телефона" value={form.phone} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Интересующая услуга</label>
                  <select id="service" name="service" value={form.service} onChange={handleChange}>
                    <option value="">Выберите услугу</option>
                    {SERVICES_LIST.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Сообщение</label>
                  <textarea id="message" name="message" rows="4" placeholder="Опишите вашу задачу или вопрос..." value={form.message} onChange={handleChange} />
                </div>
                <button type="submit" className="btn btn-primary btn-lg contact-submit" disabled={loading}>
                  {loading ? <span className="spinner" /> : <FiSend />}
                  {loading ? 'Отправляем...' : 'Отправить заявку'}
                </button>
                <p className="contact-privacy">
                  Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                </p>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="contact-info">
            <div className="contact-info__cards">
              {CONTACT_INFO.map(({ icon, label, value, href }) => (
                <div key={label} className="contact-info-card">
                  <div className="contact-info-card__icon">{icon}</div>
                  <div>
                    <span className="contact-info-card__label">{label}</span>
                    {href ? (
                      <a href={href} className="contact-info-card__value">{value}</a>
                    ) : (
                      <span className="contact-info-card__value">{value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Work format */}
            <div className="contact-map">
              <h4>Формат встречи</h4>
              <p>Проводим консультации онлайн, выезжаем на объект или встречаемся в офисе по предварительной договорённости.</p>
            </div>

            {/* Working hours */}
            <div className="contact-hours">
              <h4>График работы</h4>
              <div className="contact-hours__list">
                {[
                  { day: 'Понедельник – Пятница', time: '9:00 – 18:00', open: true },
                  { day: 'Суббота', time: '10:00 – 15:00', open: true },
                  { day: 'Воскресенье', time: 'Выходной', open: false },
                ].map(({ day, time, open }) => (
                  <div key={day} className="contact-hours__row">
                    <span>{day}</span>
                    <span className={open ? 'contact-hours__time--open' : 'contact-hours__time--closed'}>{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
