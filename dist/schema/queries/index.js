import { gql } from 'graphql-tag';
export const queryTypeDefs = gql `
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
        users: (_, __, { prisma }) => prisma.user.findMany(),
        user: (_, { id }, { prisma }) => prisma.user.findUnique({ where: { id } }),
        // ── Jobs ───────────────────────────────────────────────────────────────
        jobs: (_, { status }, { prisma }) => prisma.job.findMany({ where: status ? { status: status } : undefined }),
        job: (_, { id }, { prisma }) => prisma.job.findUnique({ where: { id } }),
        // ── Applications ───────────────────────────────────────────────────────
        applications: (_, __, { prisma }) => prisma.application.findMany(),
        application: (_, { id }, { prisma }) => prisma.application.findUnique({ where: { id } }),
        applicationsByJob: (_, { jobId }, { prisma }) => prisma.application.findMany({ where: { jobId } }),
        applicationsByApplicant: (_, { applicantId }, { prisma }) => prisma.application.findMany({ where: { applicantId } }),
    },
};
