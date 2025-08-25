import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import { resolvers } from './resolvers/index.js';
import { MovieRepository } from './database/repositories/MovieRepository.js';

const server = new ApolloServer({
  typeDefs,
  resolvers
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
  context: async () => ({
    repositories: {
      movieRepository: new MovieRepository(),
    }
  })
});

console.log(`🚀 Servidor listo en ${url}`);
