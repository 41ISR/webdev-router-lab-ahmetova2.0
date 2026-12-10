<<<<<<< HEAD
import { useSearchParams, Link } from 'react-router-dom';

export default function GenreFilter({ genres }) {
  const [searchParams] = useSearchParams();
  const activeGenre = searchParams.get('genre') || '';
=======
export default function GenreFilter({ genres }) {
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34

  return (
    <div className="genres">
      {genres.map((genre) => (
<<<<<<< HEAD
        <Link
          key={genre.id || 'all'}
          to={genre.id ? `/movies?genre=${genre.id}` : '/movies'}
          className={'genre-btn' + ((genre.id || '') === activeGenre ? ' active' : '')}
        >
          {genre.label}
        </Link>
      ))}
    </div>
  );
}
=======
        <a
          key={genre.id || 'all'}
          href={genre.id ? `/movies?genre=${genre.id}` : '/movies'}
          className="genre-btn"
        >
          {genre.label}
        </a>
      ))}
    </div>
  );
}
>>>>>>> 08a7003ddf88b34b180e4ccdc5cde6b94a122e34
