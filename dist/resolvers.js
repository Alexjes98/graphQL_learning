export const resolvers = {
    Query: {
        hello: (_parent, _args, _ctx) => {
            return 'Hello from Apollo + Express!';
        },
    },
};
