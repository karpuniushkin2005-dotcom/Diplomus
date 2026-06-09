import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <a className="logo" href="#top" onClick={close}>IMPULSE</a>
        <nav className={`nav${open ? ' nav--open' : ''}`} id="nav">
          <a href="#about" onClick={close}>О нас</a>
          <a href="#gallery" onClick={close}>Галерея</a>
          <a href="#promos" onClick={close}>Акции</a>
          <a href="#cards" onClick={close}>Абонементы</a>
          <a href="#studios" onClick={close}>Студии</a>
          <a href="#kids" onClick={close}>Дети</a>
          <a href="#team" onClick={close}>Команда</a>
          <a href="#jobs" onClick={close}>Вакансии</a>
          <a href="#contacts" onClick={close}>Контакты</a>
          <Link to="/login" onClick={close}>Вход</Link>
          <Link to="/register" onClick={close}>Регистрация</Link>
          <Link to="/admin" onClick={close}>Админ</Link>
        </nav>
        <button
          className="burger"
          type="button"
          aria-label="Открыть меню"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
