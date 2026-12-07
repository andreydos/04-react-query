import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useCallback, useEffect, useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import ReactPaginateImport from 'react-paginate';
import ErrorMessage from '../ErrorMessage/ErrorMessage.tsx';
import Loader from '../Loader/Loader.tsx';
import MovieGrid from '../MovieGrid/MovieGrid.tsx';
import MovieModal from '../MovieModal/MovieModal.tsx';
import SearchBar from '../SearchBar/SearchBar.tsx';
import fetchMovies from '../../services/movieService.ts';
import type { Movie } from '../../types/movie.ts';
import css from './App.module.css';

// Vite exposes this CJS package as `{ default: Component }`.
const ReactPaginate =
  typeof ReactPaginateImport === 'function'
    ? ReactPaginateImport
    : (
        ReactPaginateImport as unknown as {
          default: typeof ReactPaginateImport;
        }
      ).default;

interface MoviePageChange {
  selected: number;
}

export default function App() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ['movies', query, page],
    queryFn: () => fetchMovies(query, page),
    enabled: query !== '',
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (!isSuccess || !data || data.results.length > 0) {
      return;
    }

    toast.error('No movies found for your request.', { id: 'no-movies' });
  }, [data, isSuccess]);

  const handleSearch = (nextQuery: string): void => {
    setQuery(nextQuery);
    setPage(1);
    setSelectedMovie(null);
  };

  const handlePageChange = ({ selected }: MoviePageChange): void => {
    setPage(selected + 1);
  };

  const handleSelectMovie = (movie: Movie): void => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = useCallback((): void => {
    setSelectedMovie(null);
  }, []);

  const hasMovies = Boolean(data && data.results.length > 0 && !isError);
  const totalPages = data?.total_pages ?? 0;

  return (
    <div className={css.app}>
      <Toaster position="top-right" />
      <SearchBar onSubmit={handleSearch} />
      {isLoading && !data && <Loader />}
      {isError && <ErrorMessage />}
      {hasMovies && totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={handlePageChange}
          forcePage={page - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      {hasMovies && data && (
        <MovieGrid movies={data.results} onSelect={handleSelectMovie} />
      )}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
}
