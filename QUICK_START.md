# Quick Start Testing Guide

## 1. Import Postman Collection

### Option A: Import the JSON file
1. Open Postman
2. Click **Import** (top left)
3. Drag and drop `postman_collection.json` or click **Upload Files**
4. Select the file and click **Import**

### Option B: Manual Setup
Follow the examples in `POSTMAN_GUIDE.md`

---

## 2. Start Everything

```bash
# Start database
docker compose up -d

# Run migrations (first time only)
npm run db:migrate

# Start the server
npm run dev
```

Server will be at: **http://localhost:4000/graphql**

---

## 3. Quick Test Flow (Copy-Paste Ready)

### Step 1: Create a Recruiter

**POST** `http://localhost:4000/graphql`

```json
{
  "query": "mutation { createUser(input: { name: \"John Recruiter\", email: \"john@company.com\", role: RECRUITER }) { id name email role } }"
}
```

**Copy the `id` from the response** → This is your `RECRUITER_ID`

---

### Step 2: Create an Applicant

```json
{
  "query": "mutation { createUser(input: { name: \"Jane Applicant\", email: \"jane@email.com\", role: APPLICANT }) { id name email role } }"
}
```

**Copy the `id` from the response** → This is your `APPLICANT_ID`

---

### Step 3: Create a Job

Replace `YOUR_RECRUITER_ID` with the ID from Step 1:

```json
{
  "query": "mutation { createJob(input: { title: \"Senior Software Engineer\", description: \"Great opportunity\", company: \"Tech Corp\", location: \"San Francisco\", postedById: \"YOUR_RECRUITER_ID\" }) { id title company status } }"
}
```

**Copy the `id` from the response** → This is your `JOB_ID`

---

### Step 4: Apply to the Job

Replace `YOUR_JOB_ID` and `YOUR_APPLICANT_ID`:

```json
{
  "query": "mutation { applyToJob(input: { jobId: \"YOUR_JOB_ID\", applicantId: \"YOUR_APPLICANT_ID\", coverLetter: \"I'm very interested!\" }) { id status job { title } applicant { name } } }"
}
```

**Copy the `id` from the response** → This is your `APPLICATION_ID`

---

### Step 5: View All Data

**Get all users:**
```json
{
  "query": "{ users { id name email role } }"
}
```

**Get all jobs with applications:**
```json
{
  "query": "{ jobs { id title company status applications { id status applicant { name } } } }"
}
```

**Get all applications:**
```json
{
  "query": "{ applications { id status job { title } applicant { name } coverLetter } }"
}
```

---

### Step 6: Update Application Status

Replace `YOUR_APPLICATION_ID`:

**Accept:**
```json
{
  "query": "mutation { updateApplicationStatus(input: { id: \"YOUR_APPLICATION_ID\", status: ACCEPTED }) { id status } }"
}
```

**Reject:**
```json
{
  "query": "mutation { updateApplicationStatus(input: { id: \"YOUR_APPLICATION_ID\", status: REJECTED }) { id status } }"
}
```

---

## 4. Test Error Cases

### Try to create job as applicant (should fail):
```json
{
  "query": "mutation { createJob(input: { title: \"Test\", description: \"Test\", company: \"Test\", location: \"Test\", postedById: \"YOUR_APPLICANT_ID\" }) { id } }"
}
```

**Expected error:** "Only RECRUITERs can post jobs."

---

### Try to apply as recruiter (should fail):
```json
{
  "query": "mutation { applyToJob(input: { jobId: \"YOUR_JOB_ID\", applicantId: \"YOUR_RECRUITER_ID\" }) { id } }"
}
```

**Expected error:** "Only APPLICANTs can apply to jobs."

---

### Try to apply twice to same job (should fail):
Run the same apply mutation twice with the same jobId and applicantId.

**Expected error:** "You have already applied to this job."

---

### Close a job and try to apply (should fail):

**Close the job:**
```json
{
  "query": "mutation { updateJobStatus(input: { id: \"YOUR_JOB_ID\", status: CLOSED }) { id status } }"
}
```

**Try to apply:**
```json
{
  "query": "mutation { applyToJob(input: { jobId: \"YOUR_JOB_ID\", applicantId: \"ANOTHER_APPLICANT_ID\" }) { id } }"
}
```

**Expected error:** "This job is no longer open."

---

## 5. Using GraphQL Variables (Recommended)

Instead of inline values, use variables for cleaner queries:

**Query:**
```graphql
mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    id
    name
    email
    role
  }
}
```

**Variables (separate tab in Postman):**
```json
{
  "input": {
    "name": "Test User",
    "email": "test@example.com",
    "role": "APPLICANT"
  }
}
```

This is the approach used in the imported Postman collection!

---

## 6. Verify Database

You can also check the database directly:

```bash
# Open Prisma Studio (visual database browser)
npm run db:studio
```

Opens at: **http://localhost:5555**

---

## Troubleshooting

### Server won't start
- Check if port 4000 is available
- Make sure database is running: `docker compose ps`
- Check `.env` file has correct `DATABASE_URL`

### Database connection error
- Verify Docker container is running: `docker compose ps`
- Check connection string in `.env`
- Try restarting: `docker compose restart`

### "Table does not exist" error
- Run migrations: `npm run db:migrate`

### Need to reset database
```bash
# Stop and remove database
docker compose down -v

# Start fresh
docker compose up -d
npm run db:migrate
```
