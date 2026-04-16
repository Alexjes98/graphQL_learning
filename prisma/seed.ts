import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Seeding database...');

  // Create recruiters
  const recruiter1 = await prisma.user.create({
    data: {
      name: 'John Recruiter',
      email: 'john@techcorp.com',
      role: 'RECRUITER',
    },
  });

  const recruiter2 = await prisma.user.create({
    data: {
      name: 'Sarah HR',
      email: 'sarah@startup.com',
      role: 'RECRUITER',
    },
  });

  console.log('✅ Created recruiters:', recruiter1.name, recruiter2.name);

  // Create applicants
  const applicant1 = await prisma.user.create({
    data: {
      name: 'Jane Developer',
      email: 'jane@email.com',
      role: 'APPLICANT',
    },
  });

  const applicant2 = await prisma.user.create({
    data: {
      name: 'Mike Engineer',
      email: 'mike@email.com',
      role: 'APPLICANT',
    },
  });

  const applicant3 = await prisma.user.create({
    data: {
      name: 'Lisa Designer',
      email: 'lisa@email.com',
      role: 'APPLICANT',
    },
  });

  console.log('✅ Created applicants:', applicant1.name, applicant2.name, applicant3.name);

  // Create jobs
  const job1 = await prisma.job.create({
    data: {
      title: 'Senior Software Engineer',
      description: 'We are looking for an experienced software engineer to join our team. Must have 5+ years of experience with Node.js and TypeScript.',
      company: 'Tech Corp',
      location: 'San Francisco, CA',
      status: 'OPEN',
      postedById: recruiter1.id,
    },
  });

  const job2 = await prisma.job.create({
    data: {
      title: 'Frontend Developer',
      description: 'Looking for a React expert with 3+ years experience. Remote work available.',
      company: 'Startup Inc',
      location: 'Remote',
      status: 'OPEN',
      postedById: recruiter1.id,
    },
  });

  const job3 = await prisma.job.create({
    data: {
      title: 'Full Stack Developer',
      description: 'Join our growing team! Experience with React, Node.js, and PostgreSQL required.',
      company: 'Digital Agency',
      location: 'New York, NY',
      status: 'OPEN',
      postedById: recruiter2.id,
    },
  });

  const job4 = await prisma.job.create({
    data: {
      title: 'Backend Engineer',
      description: 'Build scalable APIs and microservices. Python and Go experience preferred.',
      company: 'Cloud Solutions',
      location: 'Austin, TX',
      status: 'CLOSED',
      postedById: recruiter2.id,
    },
  });

  console.log('✅ Created jobs:', job1.title, job2.title, job3.title, job4.title);

  // Create applications
  const app1 = await prisma.application.create({
    data: {
      jobId: job1.id,
      applicantId: applicant1.id,
      coverLetter: 'I am very interested in this position and believe my 6 years of experience with Node.js and TypeScript make me a great fit.',
      status: 'PENDING',
    },
  });

  const app2 = await prisma.application.create({
    data: {
      jobId: job1.id,
      applicantId: applicant2.id,
      coverLetter: 'I have been working with Node.js for 7 years and would love to join your team.',
      status: 'ACCEPTED',
    },
  });

  const app3 = await prisma.application.create({
    data: {
      jobId: job2.id,
      applicantId: applicant1.id,
      coverLetter: 'React is my specialty! I have built multiple production applications.',
      status: 'PENDING',
    },
  });

  const app4 = await prisma.application.create({
    data: {
      jobId: job2.id,
      applicantId: applicant3.id,
      status: 'REJECTED',
    },
  });

  const app5 = await prisma.application.create({
    data: {
      jobId: job3.id,
      applicantId: applicant2.id,
      coverLetter: 'I am a full stack developer with 5 years of experience in the exact stack you mentioned.',
      status: 'PENDING',
    },
  });

  const app6 = await prisma.application.create({
    data: {
      jobId: job3.id,
      applicantId: applicant3.id,
      coverLetter: 'I would love to work in New York and have all the required skills.',
      status: 'PENDING',
    },
  });

  console.log('✅ Created', 6, 'applications');

  console.log('\n🎉 Seeding completed successfully!\n');
  console.log('📊 Summary:');
  console.log(`   - ${2} Recruiters`);
  console.log(`   - ${3} Applicants`);
  console.log(`   - ${4} Jobs (3 OPEN, 1 CLOSED)`);
  console.log(`   - ${6} Applications (4 PENDING, 1 ACCEPTED, 1 REJECTED)`);
  console.log('\n💡 You can now test the API with existing data!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
