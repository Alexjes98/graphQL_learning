import type { Application, Job, User, Context } from '../../../types.js';

export const applicationResolvers = {
  Application: {
    createdAt: (parent: Application): string => parent.createdAt.toISOString(),

    job: (parent: Application, _: unknown, { prisma }: Context): Promise<Job | null> =>
      prisma.job.findUnique({ where: { id: parent.jobId } }),

    applicant: (parent: Application, _: unknown, { prisma }: Context): Promise<User | null> =>
      prisma.user.findUnique({ where: { id: parent.applicantId } }),
  },
};
