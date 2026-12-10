<<<<<<< HEAD
import { useSearchParams } from 'react-router-dom';
=======
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
import MovieCard from '../components/MovieCard.jsx';
import GenreFilter from '../components/GenreFilter.jsx';
import { movies, genres } from '../data/movies.js';

export default function MoviesPage() {
<<<<<<< HEAD
  const [searchParams] = useSearchParams();
  const selectedGenre = searchParams.get('genre') || '';

  const visibleMovies = selectedGenre
    ? movies.filter((movie) => movie.genre === selectedGenre)
    : movies;
=======
  const selectedGenre = '';
  const visibleMovies = movies;
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34

  return (
    <section className="page-shell">
      <span className="eyebrow">CATALOG</span>
      <h1 className="page-title">Все фильмы</h1>
      <p className="page-description">
<<<<<<< HEAD
        Выберите жанр. Выбранный фильтр хранится в адресной строке.
=======
        Выберите жанр. Выбранный фильтр должен храниться в адресной строке.
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
      </p>

      <GenreFilter genres={genres} />

      <div className="movie-grid">
        {visibleMovies.map((movie) => (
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
