import type { MouseEventHandler } from 'react';
import type { Movie } from '../../types/movie.ts';
import css from './MovieGrid.module.css';

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={css.grid}>
      {movies.map((movie) => {
        const handleClick: MouseEventHandler<HTMLDivElement> = () => {
          onSelect(movie);
        };

        return (
          <li key={movie.id}>
            <div className={css.card} onClick={handleClick}>
              <img
                className={css.image}
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                loading="lazy"
              />
              <h2 className={css.title}>{movie.title}</h2>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
