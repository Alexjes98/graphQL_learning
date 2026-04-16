import { gql } from 'graphql-tag';
import type { Context, User, Job, Application } from '../../types.js';

export const queryTypeDefs = gql`
  type Query {
    # Users
    users: [User!]!
    user(id: ID!): User

    # Jobs
    jobs(status: JobStatus): [Job!]!
    job(id: ID!): Job

    # Applications
    applications: [Application!]!
    application(id: ID!): Application
    applicationsByJob(jobId: ID!): [Application!]!
    applicationsByApplicant(applicantId: ID!): [Application!]!
  }
`;

export const queryResolvers = {
  Query: {
    // ── Users ──────────────────────────────────────────────────────────────
    users: (_: unknown, __: unknown, { prisma }: Context): Promise<User[]> =>
      prisma.user.findMany(),

    user: (_: unknown, { id }: { id: string }, { prisma }: Context): Promise<User | null> =>
      prisma.user.findUnique({ where: { id } }),

    // ── Jobs ───────────────────────────────────────────────────────────────
    jobs: (
      _: unknown,
      { status }: { status?: string },
      { prisma }: Context
    ): Promise<Job[]> =>
      prisma.job.findMany({ where: status ? { status: status as Job['status'] } : undefined }),

    job: (_: unknown, { id }: { id: string }, { prisma }: Context): Promise<Job | null> =>
      prisma.job.findUnique({ where: { id } }),

    // ── Applications ───────────────────────────────────────────────────────
    applications: (_: unknown, __: unknown, { prisma }: Context): Promise<Application[]> =>
      prisma.application.findMany(),

    application: (
      _: unknown,
      { id }: { id: string },
      { prisma }: Context
    ): Promise<Application | null> =>
      prisma.application.findUnique({ where: { id } }),

    applicationsByJob: (
      _: unknown,
      { jobId }: { jobId: string },
      { prisma }: Context
    ): Promise<Application[]> =>
      prisma.application.findMany({ where: { jobId } }),

    applicationsByApplicant: (
      _: unknown,
      { applicantId }: { applicantId: string },
      { prisma }: Context
    ): Promise<Application[]> =>
      prisma.application.findMany({ where: { applicantId } }),
  },
};
