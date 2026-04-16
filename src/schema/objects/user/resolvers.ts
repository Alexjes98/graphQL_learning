import type { User, Job, Application, Context } from '../../../types.js';

export const userResolvers = {
  User: {
    createdAt: (parent: User): string => parent.createdAt.toISOString(),

    postedJobs: (parent: User, _: unknown, { prisma }: Context): Promise<Job[]> =>
      prisma.job.findMany({ where: { postedById: parent.id } }),

    applications: (parent: User, _: unknown, { prisma }: Context): Promise<Application[]> =>
      prisma.application.findMany({ where: { applicantId: parent.id } }),
  },
};
