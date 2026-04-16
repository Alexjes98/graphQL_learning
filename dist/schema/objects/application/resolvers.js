export const applicationResolvers = {
    Application: {
        createdAt: (parent) => parent.createdAt.toISOString(),
        job: (parent, _, { prisma }) => prisma.job.findUnique({ where: { id: parent.jobId } }),
        applicant: (parent, _, { prisma }) => prisma.user.findUnique({ where: { id: parent.applicantId } }),
    },
};
