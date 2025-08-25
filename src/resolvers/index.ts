export const resolvers = {
  Query: {
    getMovies: (parent, args, context, info) => {
      return context.repositories.movieRepository.findAll();
    },
  },
};
