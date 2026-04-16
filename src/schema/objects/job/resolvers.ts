import type { Job, User, Application, Context } from '../../../types.js';

export const jobResolvers = {
  Job: {
    createdAt: (parent: Job): string => parent.createdAt.toISOString(),

    postedBy: (parent: Job, _: unknown, { prisma }: Context): Promise<User | null> =>
      prisma.user.findUnique({ where: { id: parent.postedById } }),

    applications: (parent: Job, _: unknown, { prisma }: Context): Promise<Application[]> =>
      prisma.application.findMany({ where: { jobId: parent.id } }),
  },
};
