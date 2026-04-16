import { PubSub } from 'graphql-subscriptions';

// Single shared PubSub instance for the whole server.
// For production, swap this with a Redis-backed PubSub.
export const pubsub = new PubSub();
