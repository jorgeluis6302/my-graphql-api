export const typeDefs = `#graphql
  type Movie {
    movieId: String
    title: String
    year: Int
  }

  type Query {
    getMovies: [Movie]
  }
`;
