interface CardMovie {
  Title: string;
  Year: string;
  Poster: string;
  imdbRating: string;
}

const DEFAULT_CARD_MOVIE: CardMovie = {
  Title: 'Título do Filme',
  Year: '2024',
  Poster: '/path-to-placeholder.jpg',
  imdbRating: '9.5',
};

export function normalizeCardMovie(movie?: CardMovie): CardMovie {
  const resolvedMovie = movie ?? DEFAULT_CARD_MOVIE;

  return {
    ...resolvedMovie,
    Poster: resolvedMovie.Poster !== 'N/A' ? resolvedMovie.Poster : '/placeholder.png',
  };
}