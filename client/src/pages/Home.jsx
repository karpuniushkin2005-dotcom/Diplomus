import { useEffect, useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import { apiRequest } from '../api.js';

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2200&q=95',
  'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=2200&q=95',
  'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=2200&q=95',
  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2200&q=95'
];

const CLUB_SLIDES = [
  { img: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1500&q=80', n: '01', title: 'Просторный тренажерный зал', text: 'Зона силовых и функциональных тренировок для новичков и опытных клиентов.' },
  { img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1500&q=80', n: '02', title: 'Групповые программы', text: 'Сайкл, растяжка, функциональный тренинг и занятия под разные цели.' },
  { img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=1500&q=80', n: '03', title: 'Единоборства', text: 'Бокс и ММА для взрослых и подростков в оборудованной спортивной зоне.' },
  { img: 'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1500&q=80', n: '04', title: 'Детские секции', text: 'ОФП, гимнастика, танцы и единоборства для детей от 3 лет.' }
];

const PROGRAM_IMAGES = [
  'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80'
];

const COACH_IMAGES = [
  'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1571019613914-85f342c6a11e?auto=format&fit=crop&w=800&q=80'
];

export default function Home() {
  const [programs, setPrograms] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [filter, setFilter] = useState('');
  const [heroIdx, setHeroIdx] = useState(0);
  const [slideIdx, setSlideIdx] = useState(0);
  const [lead, setLead] = useState({ fullname: '', phone: '', email: '', request_type: '', comment: '' });
  const [leadMsg, setLeadMsg] = useState('');
  const [leadOk, setLeadOk] = useState(false);
  const [agree, setAgree] = useState(false);

  useEffect(() => {
    document.body.className = '';
    Promise.all([
      apiRequest('/api/programs'),
      apiRequest('/api/coaches'),
      apiRequest('/api/schedule')
    ]).then(([p, c, s]) => {
      setPrograms(p);
      setCoaches(c);
      setSchedule(s);
    }).catch(console.error);

    apiRequest('/api/me').then(({ user }) => {
      if (user) setLead((l) => ({ ...l, fullname: user.fullname, phone: user.phone, email: user.email }));
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const t = setInterval(() => setHeroIdx((i) => (i + 1) % HERO_IMAGES.length), 4500);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setSlideIdx((i) => (i + 1) % CLUB_SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  const filtered = filter ? schedule.filter((r) => r.group_type === filter) : schedule;

  const submitLead = async (e) => {
    e.preventDefault();
    if (!agree) return;
    setLeadMsg('Отправляем заявку...');
    try {
      const result = await apiRequest('/api/applications', {
        method: 'POST',
        body: JSON.stringify(lead)
      });
      setLeadMsg(result.message);
      setLeadOk(true);
      setLead({ fullname: lead.fullname, phone: lead.phone, email: lead.email, request_type: '', comment: '' });
      setAgree(false);
    } catch (error) {
      setLeadMsg(error.message);
      setLeadOk(false);
    }
  };

  return (
    <>
      <Header />
      <main id="top">
        <section className="hero">
          <div className="hero-bg-slider" aria-hidden="true">
            {HERO_IMAGES.map((url, i) => (
              <div key={url} className={`hero-bg-slide${i === heroIdx ? ' is-active' : ''}`} style={{ backgroundImage: `url('${url}')` }} />
            ))}
          </div>
          <div className="container hero__grid">
            <div>
              <p className="eyebrow">Фитнес-клуб рядом с метро</p>
              <h1>Тренировки, которые становятся образом жизни</h1>
              <p className="hero__text">Современный фитнес-клуб для силовых тренировок, групповых программ, единоборств и персонального сопровождения.</p>
              <div className="hero__actions">
                <a className="btn btn--primary" href="#lead">Хочу первую тренировку</a>
                <a className="btn btn--ghost" href="#schedule">Смотреть расписание</a>
              </div>
            </div>
            <div className="hero-card">
              <span>Акция до конца месяца</span>
              <strong className="promo-title">
                <span className="promo-title__start">Старт за </span>
                <span className="promo-title__zero">0</span>
                <span className="promo-title__end"> рублей</span>
              </strong>
              <p>Оставьте заявку и получите вводный инструктаж, гостевой визит и консультацию тренера.</p>
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="container stats__grid">
            <div><b>2000 м²</b><span>площадь клуба</span></div>
            <div><b>15+</b><span>групповых направлений</span></div>
            <div><b>5 мин</b><span>от метро</span></div>
            <div><b>24/7</b><span>онлайн-заявки</span></div>
          </div>
        </section>

        <section className="section promo-section" id="promos">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Спецпредложения</p>
              <h2>Выбери свой старт</h2>
            </div>
            <div className="promo-grid">
              <article className="promo-card promo-card--main">
                <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85" alt="Тренажерный зал" />
                <div><span>01</span><h3>Абонемент от 13 900 ₽</h3><p>Тренажерный зал, групповые программы, вводная тренировка и поддержка администратора.</p><a className="btn btn--primary" href="#lead">Узнать стоимость</a></div>
              </article>
              <article className="promo-card">
                <img src="https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1200&q=85" alt="Детская секция" />
                <div><span>02</span><h3>Первое занятие бесплатно</h3><p>Единоборства, ОФП, гимнастика и танцы для детей и взрослых.</p><a className="btn btn--ghost" href="#lead">Записаться</a></div>
              </article>
            </div>
          </div>
        </section>

        <section className="section gallery-section" id="gallery">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Атмосфера клуба</p>
              <h2>Залы, тренировки и команда</h2>
            </div>
            <div className="club-slider" id="clubSlider">
              {CLUB_SLIDES.map((s, i) => (
                <div key={s.n} className={`club-slide${i === slideIdx ? ' is-active' : ''}`}>
                  <img src={s.img} alt={s.title} />
                  <div className="club-slide__caption"><span>{s.n}</span><h3>{s.title}</h3><p>{s.text}</p></div>
                </div>
              ))}
              <button className="slider-btn slider-btn--prev" type="button" aria-label="Предыдущий" onClick={() => setSlideIdx((i) => (i - 1 + CLUB_SLIDES.length) % CLUB_SLIDES.length)}>‹</button>
              <button className="slider-btn slider-btn--next" type="button" aria-label="Следующий" onClick={() => setSlideIdx((i) => (i + 1) % CLUB_SLIDES.length)}>›</button>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container two-cols">
            <div><p className="eyebrow">О клубе</p><h2>Пространство для силы, здоровья и движения</h2></div>
            <p>IMPULSE Fitness объединяет тренажерный зал, функциональный тренинг, единоборства, групповые программы и детские секции. Сайт показывает цифровую витрину клуба: клиент видит услуги, расписание и отправляет заявку, а администратор работает с ней в защищенной панели.</p>
          </div>
        </section>

        <section className="section dark" id="cards">
          <div className="container">
            <div className="section-head"><p className="eyebrow">Выберите формат</p><h2>Абонементы и направления</h2></div>
            <div className="cards">
              {programs.map((p, i) => (
                <article key={p.id} className="card">
                  <img className="card__image" src={PROGRAM_IMAGES[i % PROGRAM_IMAGES.length]} alt={p.title} />
                  <p className="card__meta">{p.category}</p>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <strong>{p.price}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section dark" id="team">
          <div className="container">
            <div className="section-head"><p className="eyebrow">Наша команда</p><h2>Тренеры и инструкторы</h2></div>
            <div className="cards">
              {coaches.map((c, i) => (
                <article key={c.id} className="card">
                  <img className="card__image" src={COACH_IMAGES[i % COACH_IMAGES.length]} alt={c.name} />
                  <p className="card__meta">{c.role}</p>
                  <h3>{c.name}</h3>
                  <p>{c.description}</p>
                  <strong>Опыт: {c.experience}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="schedule">
          <div className="container">
            <div className="section-head"><p className="eyebrow">Расписание</p><h2>Ближайшие занятия</h2></div>
            <div className="admin-toolbar">
              <label htmlFor="scheduleFilter">Фильтр по группе:</label>
              <select id="scheduleFilter" value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option value="">Все группы</option>
                <option value="Взрослые">Взрослые</option>
                <option value="Дети">Дети</option>
                <option value="Новички">Новички</option>
              </select>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>День</th><th>Время</th><th>Тренировка</th><th>Тренер</th><th>Группа</th></tr></thead>
                <tbody>
                  {filtered.map((row) => (
                    <tr key={row.id}>
                      <td data-label="День">{row.day}</td>
                      <td data-label="Время">{row.time}</td>
                      <td data-label="Тренировка">{row.program}</td>
                      <td data-label="Тренер">{row.coach}</td>
                      <td data-label="Группа">{row.group_type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section lead" id="lead">
          <div className="container lead__grid">
            <div>
              <p className="eyebrow">Заявка</p>
              <h2>Заберите персональное предложение</h2>
              <p>Форма позволяет выбрать программу. Данные отправляются на сервер Node.js и сохраняются в базе данных.</p>
            </div>
            <form className="form" onSubmit={submitLead}>
              <input placeholder="Ваше имя" value={lead.fullname} onChange={(e) => setLead({ ...lead, fullname: e.target.value })} required />
              <input placeholder="+7 (___) ___-__-__" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} required />
              <input placeholder="Email" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} />
              <select value={lead.request_type} onChange={(e) => setLead({ ...lead, request_type: e.target.value })} required>
                <option value="">Выберите программу или услугу</option>
                {programs.map((p) => <option key={p.id} value={p.title}>{p.title} — {p.price}</option>)}
                <option value="Отклик на вакансию">Отклик на вакансию</option>
              </select>
              <textarea placeholder="Комментарий" value={lead.comment} onChange={(e) => setLead({ ...lead, comment: e.target.value })} />
              <label className="checkbox"><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} required /> Согласен на обработку персональных данных</label>
              <button className="btn btn--primary" type="submit">Отправить заявку</button>
              {leadMsg && <p className="form-message" style={{ color: leadOk ? '#118a32' : '#8fbf22' }}>{leadMsg}</p>}
            </form>
          </div>
        </section>

        <section className="section contacts" id="contacts">
          <div className="container contacts__grid">
            <div>
              <p className="eyebrow">Контакты</p>
              <h2>Москва, ул. Спортивная, 7к6</h2>
              <p>Пн-Пт 6:30-24:00, Сб-Вс 8:30-22:00</p>
              <p><b>Телефон:</b> 8 (495) 120-33-61</p>
            </div>
            <div className="map">Схема проезда / 3D-тур</div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
