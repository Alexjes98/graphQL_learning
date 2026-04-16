import type { Request } from 'express';
import type { PubSub } from 'graphql-subscriptions';
import type { PrismaClient } from './generated/prisma/client.js';

// ── Re-export Prisma-generated types as domain models ────────────────────────

export type { User, Job, Application } from './generated/prisma/client.js';
export type { UserRole, JobStatus, ApplicationStatus } from './generated/prisma/client.js';

// ── GraphQL context ──────────────────────────────────────────────────────────

export interface Context {
  req: Request;
  pubsub: PubSub;
  prisma: PrismaClient;
}

// ── PubSub event keys ────────────────────────────────────────────────────────

export const EVENTS = {
  APPLICATION_CREATED: 'APPLICATION_CREATED',
} as const;
