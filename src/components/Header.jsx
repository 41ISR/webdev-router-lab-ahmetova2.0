import { useState } from 'react';
<<<<<<< HEAD
import { NavLink, useNavigate } from 'react-router-dom';

export default function Header() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      navigate('/search?q=' + encodeURIComponent(trimmed));
      setQuery('');
    }
=======

export default function Header() {
  const [query, setQuery] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
  }

  return (
    <header className="header">
      <div className="header-inner">
<<<<<<< HEAD
        <NavLink to="/" className="logo">
          <span className="logo-icon">▶</span>
          <span>MovieBox</span>
        </NavLink>

        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
            Главная
          </NavLink>
          <NavLink to="/movies" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
            Фильмы
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
            О проекте
          </NavLink>
          <NavLink to="/contacts" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
            Контакты
          </NavLink>
=======
        <a href="/" className="logo">
          <span className="logo-icon">▶</span>
          <span>MovieBox</span>
        </a>

        <nav className="nav">
          <a href="/" className="nav-item">Главная</a>
          <a href="/movies" className="nav-item">Фильмы</a>
          <a href="/about" className="nav-item">О проекте</a>
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
        </nav>

        <form className="search" onSubmit={handleSubmit}>
          <span className="search-icon">⌕</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск фильмов"
          />
        </form>
      </div>
    </header>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
