import axios, { type AxiosResponse } from 'axios';
import type { Movie } from '../types/movie.ts';

const token = import.meta.env.VITE_TMDB_TOKEN;

interface FetchMoviesParams {
  query: string;
  page: number;
}

interface FetchMoviesResponse {
  results: Movie[];
  total_pages: number;
}

export default async function fetchMovies(
  query: string,
  page: number,
): Promise<FetchMoviesResponse> {
  const params: FetchMoviesParams = {
    query,
    page,
  };

  const response: AxiosResponse<FetchMoviesResponse> =
    await axios.get<FetchMoviesResponse>(
      'https://api.themoviedb.org/3/search/movie',
      {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

  return response.data;
}
