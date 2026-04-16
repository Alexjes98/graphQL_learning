import 'dotenv/config';
import http from 'http';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { WebSocketServer } from 'ws';
import { useServer } from 'graphql-ws/use/ws';
import { makeExecutableSchema } from '@graphql-tools/schema';
import { ApolloServer } from '@apollo/server';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { expressMiddleware } from '@as-integrations/express5';
import { typeDefs, resolvers } from './schema/index.js';
import { pubsub } from './pubsub.js';
import prisma from './prisma.js';
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
async function startServer() {
    const app = express();
    const httpServer = http.createServer(app);
    const schema = makeExecutableSchema({ typeDefs, resolvers });
    // WebSocket server for subscriptions
    const wsServer = new WebSocketServer({ server: httpServer, path: '/graphql' });
    const wsServerCleanup = useServer({
        schema,
        context: () => ({ req: {}, pubsub, prisma }),
    }, wsServer);
    const server = new ApolloServer({
        schema,
        plugins: [
            ApolloServerPluginDrainHttpServer({ httpServer }),
            {
                async serverWillStart() {
                    return {
                        async drainServer() {
                            await wsServerCleanup.dispose();
                        },
                    };
                },
            },
        ],
    });
    await server.start();
    app.use('/graphql', cors(), bodyParser.json(), expressMiddleware(server, {
        context: async ({ req }) => ({ req, pubsub, prisma }),
    }));
    httpServer.listen(PORT, () => {
        console.log(`🚀 HTTP  → http://localhost:${PORT}/graphql`);
        console.log(`🔌 WS    → ws://localhost:${PORT}/graphql`);
    });
}
startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
});
