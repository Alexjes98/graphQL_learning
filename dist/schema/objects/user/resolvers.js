export const userResolvers = {
    User: {
        createdAt: (parent) => parent.createdAt.toISOString(),
        postedJobs: (parent, _, { prisma }) => prisma.job.findMany({ where: { postedById: parent.id } }),
        applications: (parent, _, { prisma }) => prisma.application.findMany({ where: { applicantId: parent.id } }),
    },
};
