type Movie = {
  movieId: string;
  title: string;
  year: number;
};

const movies: Array<Movie> = [
  {
    movieId: 'movie-id-1',
    title: 'The Godfather Part 1',
    year: 1974,
  },
  {
    movieId: 'movie-id-2',
    title: 'Interstellar',
    year: 2010,
  },
];

export class MovieRepository {
  private readonly data: Array<Movie>;
  constructor() {
    this.data = movies
  }

  findAll(): Array<Movie> {
    return this.data;
  }
}
