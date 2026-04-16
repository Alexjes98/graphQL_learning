# Complete Testing Guide

## 📋 Files Overview

- **`QUICK_START.md`** - Fast copy-paste examples to test immediately
- **`POSTMAN_GUIDE.md`** - Detailed guide with all API operations
- **`postman_collection.json`** - Import this into Postman for ready-to-use requests
- **`prisma/seed.ts`** - Seed script to populate database with test data

---

## 🚀 Getting Started

### 1. Start the Database
```bash
docker compose up -d
```

### 2. Run Migrations
```bash
npm run db:migrate
```

### 3. Seed Test Data (Optional but Recommended)
```bash
npm run db:seed
```

This creates:
- 2 Recruiters
- 3 Applicants  
- 4 Jobs (3 open, 1 closed)
- 6 Applications (various statuses)

### 4. Start the Server
```bash
npm run dev
```

Server runs at: **http://localhost:4000/graphql**

---

## 🧪 Testing Options

### Option 1: Postman (Recommended)

1. **Import Collection:**
   - Open Postman
   - Click **Import**
   - Select `postman_collection.json`

2. **Update IDs:**
   - After seeding, run "Get All Users" to get user IDs
   - Run "Get All Jobs" to get job IDs
   - Replace placeholder IDs in requests

3. **Start Testing:**
   - All requests are organized in folders
   - Variables are pre-configured
   - Just update the IDs and send!

### Option 2: cURL

```bash
# Create a user
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { createUser(input: { name: \"Test User\", email: \"test@example.com\", role: APPLICANT }) { id name email role } }"
  }'

# Get all users
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "{ users { id name email role } }"
  }'
```

### Option 3: GraphQL Playground / Apollo Sandbox

Visit: https://studio.apollographql.com/sandbox

1. Set endpoint to: `http://localhost:4000/graphql`
2. Use the built-in schema explorer
3. Auto-completion and documentation included!

---

## 📊 View Database

### Prisma Studio (Visual Database Browser)
```bash
npm run db:studio
```

Opens at: **http://localhost:5555**

- View all tables
- Edit data directly
- See relationships
- Filter and search

---

## 🎯 Quick Test Scenarios

### Scenario 1: Complete Job Application Flow

1. **Get a recruiter ID:**
   ```json
   { "query": "{ users { id name role } }" }
   ```

2. **Create a job:**
   ```json
   {
     "query": "mutation { createJob(input: { title: \"Test Job\", description: \"Test\", company: \"Test Co\", location: \"Remote\", postedById: \"RECRUITER_ID\" }) { id title } }"
   }
   ```

3. **Get an applicant ID:**
   ```json
   { "query": "{ users { id name role } }" }
   ```

4. **Apply to the job:**
   ```json
   {
     "query": "mutation { applyToJob(input: { jobId: \"JOB_ID\", applicantId: \"APPLICANT_ID\", coverLetter: \"I'm interested!\" }) { id status } }"
   }
   ```

5. **View the application:**
   ```json
   { "query": "{ applications { id status job { title } applicant { name } } }" }
   ```

6. **Accept the application:**
   ```json
   {
     "query": "mutation { updateApplicationStatus(input: { id: \"APPLICATION_ID\", status: ACCEPTED }) { id status } }"
   }
   ```

### Scenario 2: Test Validation Rules

**Try to create job as applicant (should fail):**
```json
{
  "query": "mutation { createJob(input: { title: \"Test\", description: \"Test\", company: \"Test\", location: \"Test\", postedById: \"APPLICANT_ID\" }) { id } }"
}
```

**Try to apply as recruiter (should fail):**
```json
{
  "query": "mutation { applyToJob(input: { jobId: \"JOB_ID\", applicantId: \"RECRUITER_ID\" }) { id } }"
}
```

**Try to apply to closed job (should fail):**
```json
{
  "query": "mutation { applyToJob(input: { jobId: \"CLOSED_JOB_ID\", applicantId: \"APPLICANT_ID\" }) { id } }"
}
```

**Try to apply twice (should fail):**
Run the same apply mutation twice with same IDs.

---

## 🔍 Useful Queries

### Get User with All Relations
```graphql
query {
  user(id: "USER_ID") {
    id
    name
    email
    role
    createdAt
    postedJobs {
      id
      title
      company
      status
      applications {
        id
        status
        applicant {
          name
        }
      }
    }
    applications {
      id
      status
      job {
        title
        company
      }
      coverLetter
    }
  }
}
```

### Get Job with All Details
```graphql
query {
  job(id: "JOB_ID") {
    id
    title
    description
    company
    location
    status
    createdAt
    postedBy {
      name
      email
    }
    applications {
      id
      status
      createdAt
      applicant {
        name
        email
      }
      coverLetter
    }
  }
}
```

### Get Applications Summary
```graphql
query {
  applications {
    id
    status
    createdAt
    job {
      title
      company
      status
    }
    applicant {
      name
      email
    }
    coverLetter
  }
}
```

---

## 🛠️ Database Management

### Reset Database
```bash
# Stop and remove database (deletes all data)
docker compose down -v

# Start fresh
docker compose up -d
npm run db:migrate
npm run db:seed
```

### View Logs
```bash
# Server logs
# (visible in terminal where you ran npm run dev)

# Database logs
docker compose logs postgres -f
```

### Connect to Database Directly
```bash
docker exec -it graphql_postgres psql -U postgres -d graphql_db
```

Then run SQL:
```sql
-- View all users
SELECT * FROM "User";

-- View all jobs
SELECT * FROM "Job";

-- View all applications
SELECT * FROM "Application";

-- Exit
\q
```

---

## 📝 Available Enums

### UserRole
- `RECRUITER` - Can post jobs
- `APPLICANT` - Can apply to jobs

### JobStatus
- `OPEN` - Accepting applications
- `CLOSED` - Not accepting applications

### ApplicationStatus
- `PENDING` - Awaiting review
- `ACCEPTED` - Application accepted
- `REJECTED` - Application rejected

---

## 🐛 Troubleshooting

### "Cannot find module" errors
```bash
npm run db:generate
npm run build
```

### Database connection refused
```bash
docker compose ps  # Check if running
docker compose up -d  # Start if not running
```

### Port 4000 already in use
```bash
# Change PORT in .env or kill the process
lsof -ti:4000 | xargs kill -9
```

### Migrations out of sync
```bash
npx prisma migrate reset  # Resets DB and runs all migrations
npm run db:seed  # Re-seed data
```

### Need fresh start
```bash
# Nuclear option - delete everything
docker compose down -v
rm -rf prisma/migrations
rm -rf node_modules
npm install
docker compose up -d
npm run db:migrate
npm run db:seed
npm run dev
```

---

## 📚 Additional Resources

- **Prisma Docs:** https://www.prisma.io/docs
- **GraphQL Docs:** https://graphql.org/learn/
- **Apollo Server:** https://www.apollographql.com/docs/apollo-server/

---

## 💡 Tips

1. **Use Prisma Studio** to visually inspect data while testing
2. **Keep Postman collection updated** with real IDs from your database
3. **Use GraphQL variables** instead of inline values for cleaner queries
4. **Test error cases** to ensure validation works correctly
5. **Check server logs** if something doesn't work as expected

Happy Testing! 🚀
