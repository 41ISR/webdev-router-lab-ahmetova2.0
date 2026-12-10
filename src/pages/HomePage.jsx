<<<<<<< HEAD
import { Link } from 'react-router-dom';
=======
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
import MovieCard from '../components/MovieCard.jsx';
import { movies } from '../data/movies.js';

export default function HomePage() {
  return (
    <section className="page-shell">
      <div className="hero">
        <div className="hero-copy">
          <span className="eyebrow">MOVIEBOX / 2026</span>
          <h1>Фильмы, которые<br />стоит посмотреть</h1>
          <p>
            Небольшая коллекция фильмов с поиском, жанрами
            и отдельными страницами для каждого фильма.
          </p>
<<<<<<< HEAD
          <Link to="/movies" className="primary-btn">Открыть каталог</Link>
=======
          <a href="/movies" className="primary-btn">Открыть каталог</a>
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
        </div>

        <div className="hero-poster">
          <span>FILM<br />NIGHT</span>
          <small>EST. 2026</small>
        </div>
      </div>

      <div className="section-head">
        <div>
          <span className="eyebrow">EDITOR'S PICK</span>
          <h2>Популярное сейчас</h2>
        </div>
<<<<<<< HEAD
        <Link to="/movies" className="text-link">Все фильмы →</Link>
=======
        <a href="/movies" className="text-link">Все фильмы →</a>
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
      </div>

      <div className="movie-grid">
        {movies.slice(0, 4).map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
