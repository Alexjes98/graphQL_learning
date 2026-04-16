export const jobResolvers = {
    Job: {
        createdAt: (parent) => parent.createdAt.toISOString(),
        postedBy: (parent, _, { prisma }) => prisma.user.findUnique({ where: { id: parent.postedById } }),
        applications: (parent, _, { prisma }) => prisma.application.findMany({ where: { jobId: parent.id } }),
    },
};
