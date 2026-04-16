import { gql } from 'graphql-tag';
import { EVENTS } from '../../types.js';
export const mutationTypeDefs = gql `
  # ── User inputs ────────────────────────────────────────────────────────────
  input CreateUserInput {
    name: String!
    email: String!
    role: UserRole!
  }

  # ── Job inputs ─────────────────────────────────────────────────────────────
  input CreateJobInput {
    title: String!
    description: String!
    company: String!
    location: String!
    postedById: ID!
  }

  input UpdateJobStatusInput {
    id: ID!
    status: JobStatus!
  }

  # ── Application inputs ─────────────────────────────────────────────────────
  input ApplyToJobInput {
    jobId: ID!
    applicantId: ID!
    coverLetter: String
  }

  input UpdateApplicationStatusInput {
    id: ID!
    status: ApplicationStatus!
  }

  type Mutation {
    # Users
    createUser(input: CreateUserInput!): User!

    # Jobs
    createJob(input: CreateJobInput!): Job!
    updateJobStatus(input: UpdateJobStatusInput!): Job!

    # Applications
    applyToJob(input: ApplyToJobInput!): Application!
    updateApplicationStatus(input: UpdateApplicationStatusInput!): Application!
  }
`;
export const mutationResolvers = {
    Mutation: {
        // ── Users ───────────────────────────────────────────────────────────────
        createUser: (_, { input }, { prisma }) => prisma.user.create({ data: input }),
        // ── Jobs ────────────────────────────────────────────────────────────────
        createJob: async (_, { input, }, { prisma }) => {
            const poster = await prisma.user.findUnique({ where: { id: input.postedById } });
            if (!poster)
                throw new Error(`User ${input.postedById} not found.`);
            if (poster.role !== 'RECRUITER')
                throw new Error('Only RECRUITERs can post jobs.');
            return prisma.job.create({ data: { ...input, status: 'OPEN' } });
        },
        updateJobStatus: async (_, { input }, { prisma }) => {
            const job = await prisma.job.findUnique({ where: { id: input.id } });
            if (!job)
                throw new Error(`Job ${input.id} not found.`);
            return prisma.job.update({ where: { id: input.id }, data: { status: input.status } });
        },
        // ── Applications ────────────────────────────────────────────────────────
        applyToJob: async (_, { input }, { prisma, pubsub }) => {
            const job = await prisma.job.findUnique({ where: { id: input.jobId } });
            if (!job)
                throw new Error(`Job ${input.jobId} not found.`);
            if (job.status !== 'OPEN')
                throw new Error('This job is no longer open.');
            const applicant = await prisma.user.findUnique({ where: { id: input.applicantId } });
            if (!applicant)
                throw new Error(`User ${input.applicantId} not found.`);
            if (applicant.role !== 'APPLICANT')
                throw new Error('Only APPLICANTs can apply to jobs.');
            const application = await prisma.application.create({
                data: {
                    jobId: input.jobId,
                    applicantId: input.applicantId,
                    coverLetter: input.coverLetter ?? null,
                    status: 'PENDING',
                },
            });
            await pubsub.publish(EVENTS.APPLICATION_CREATED, {
                applicationCreated: application,
            });
            return application;
        },
        updateApplicationStatus: async (_, { input }, { prisma }) => {
            const application = await prisma.application.findUnique({ where: { id: input.id } });
            if (!application)
                throw new Error(`Application ${input.id} not found.`);
            return prisma.application.update({
                where: { id: input.id },
                data: { status: input.status },
            });
        },
    },
};
