<<<<<<< HEAD
import { useSearchParams } from 'react-router-dom';
=======
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
import MovieCard from '../components/MovieCard.jsx';
import { movies } from '../data/movies.js';

export default function SearchPage() {
<<<<<<< HEAD
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('q') || '').trim();
=======
  const query = '';
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34

  const results = query
    ? movies.filter((movie) =>
        `${movie.title} ${movie.originalTitle}`
          .toLowerCase()
          .includes(query.toLowerCase())
      )
    : [];

  return (
    <section className="page-shell">
      <span className="eyebrow">SEARCH</span>
      <h1 className="page-title">Результаты поиска</h1>

      <p className="page-description">
        {query
          ? `По запросу «${query}» найдено: ${results.length}`
          : 'Введите название фильма в поиске сверху.'}
      </p>

      <div className="movie-grid">
        {results.length > 0 ? (
          results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        ) : (
          <div className="empty-search">
            {query ? 'Ничего не найдено.' : 'Здесь появятся результаты поиска.'}
          </div>
        )}
      </div>
    </section>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
