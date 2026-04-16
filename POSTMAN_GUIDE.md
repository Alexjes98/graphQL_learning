# GraphQL API Testing Guide with Postman

## Setup

1. **Start the database:**
   ```bash
   docker compose up -d
   ```

2. **Run migrations:**
   ```bash
   npm run db:migrate
   ```

3. **Start the server:**
   ```bash
   npm run dev
   ```

4. **Server will be running at:** `http://localhost:4000/graphql`

## Postman Configuration

### Basic Setup for All Requests

1. **Method:** `POST`
2. **URL:** `http://localhost:4000/graphql`
3. **Headers:**
   - `Content-Type: application/json`
4. **Body:** Select `raw` and `JSON` format

---

## 1. Create Users

### Create a Recruiter

```json
{
  "query": "mutation CreateUser($input: CreateUserInput!) { createUser(input: $input) { id name email role createdAt } }",
  "variables": {
    "input": {
      "name": "John Recruiter",
      "email": "john@company.com",
      "role": "RECRUITER"
    }
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "createUser": {
      "id": "uuid-here",
      "name": "John Recruiter",
      "email": "john@company.com",
      "role": "RECRUITER",
      "createdAt": "2026-04-16T..."
    }
  }
}
```

### Create an Applicant

```json
{
  "query": "mutation CreateUser($input: CreateUserInput!) { createUser(input: $input) { id name email role createdAt } }",
  "variables": {
    "input": {
      "name": "Jane Applicant",
      "email": "jane@email.com",
      "role": "APPLICANT"
    }
  }
}
```

---

## 2. Query Users

### Get All Users

```json
{
  "query": "query GetUsers { users { id name email role createdAt } }"
}
```

### Get Single User by ID

```json
{
  "query": "query GetUser($id: ID!) { user(id: $id) { id name email role createdAt postedJobs { id title } applications { id status } } }",
  "variables": {
    "id": "paste-user-id-here"
  }
}
```

---

## 3. Create Jobs

### Create a Job (Recruiter Only)

**⚠️ Important:** Save the recruiter's ID from step 1 and use it as `postedById`

```json
{
  "query": "mutation CreateJob($input: CreateJobInput!) { createJob(input: $input) { id title description company location status createdAt postedBy { name email } } }",
  "variables": {
    "input": {
      "title": "Senior Software Engineer",
      "description": "We are looking for an experienced software engineer to join our team.",
      "company": "Tech Corp",
      "location": "San Francisco, CA",
      "postedById": "paste-recruiter-id-here"
    }
  }
}
```

### Create Another Job

```json
{
  "query": "mutation CreateJob($input: CreateJobInput!) { createJob(input: $input) { id title description company location status createdAt } }",
  "variables": {
    "input": {
      "title": "Frontend Developer",
      "description": "Looking for a React expert with 3+ years experience.",
      "company": "Startup Inc",
      "location": "Remote",
      "postedById": "paste-recruiter-id-here"
    }
  }
}
```

---

## 4. Query Jobs

### Get All Jobs

```json
{
  "query": "query GetJobs { jobs { id title company location status createdAt postedBy { name email } applications { id status applicant { name } } } }"
}
```

### Get Jobs by Status

```json
{
  "query": "query GetJobs($status: JobStatus) { jobs(status: $status) { id title company location status } }",
  "variables": {
    "status": "OPEN"
  }
}
```

### Get Single Job

```json
{
  "query": "query GetJob($id: ID!) { job(id: $id) { id title description company location status createdAt postedBy { name email role } applications { id status createdAt applicant { name email } coverLetter } } }",
  "variables": {
    "id": "paste-job-id-here"
  }
}
```

---

## 5. Apply to Jobs

### Submit Application (Applicant Only)

**⚠️ Important:** Use the applicant's ID and a job ID

```json
{
  "query": "mutation ApplyToJob($input: ApplyToJobInput!) { applyToJob(input: $input) { id status createdAt coverLetter job { title company } applicant { name email } } }",
  "variables": {
    "input": {
      "jobId": "paste-job-id-here",
      "applicantId": "paste-applicant-id-here",
      "coverLetter": "I am very interested in this position and believe my skills align perfectly with your requirements."
    }
  }
}
```

### Apply Without Cover Letter

```json
{
  "query": "mutation ApplyToJob($input: ApplyToJobInput!) { applyToJob(input: $input) { id status createdAt job { title } applicant { name } } }",
  "variables": {
    "input": {
      "jobId": "paste-another-job-id-here",
      "applicantId": "paste-applicant-id-here"
    }
  }
}
```

---

## 6. Query Applications

### Get All Applications

```json
{
  "query": "query GetApplications { applications { id status createdAt coverLetter job { title company } applicant { name email } } }"
}
```

### Get Applications by Job

```json
{
  "query": "query GetApplicationsByJob($jobId: ID!) { applicationsByJob(jobId: $jobId) { id status createdAt applicant { name email } coverLetter } }",
  "variables": {
    "jobId": "paste-job-id-here"
  }
}
```

### Get Applications by Applicant

```json
{
  "query": "query GetApplicationsByApplicant($applicantId: ID!) { applicationsByApplicant(applicantId: $applicantId) { id status createdAt job { title company location } coverLetter } }",
  "variables": {
    "applicantId": "paste-applicant-id-here"
  }
}
```

---

## 7. Update Application Status

### Accept an Application

```json
{
  "query": "mutation UpdateApplicationStatus($input: UpdateApplicationStatusInput!) { updateApplicationStatus(input: $input) { id status job { title } applicant { name email } } }",
  "variables": {
    "input": {
      "id": "paste-application-id-here",
      "status": "ACCEPTED"
    }
  }
}
```

### Reject an Application

```json
{
  "query": "mutation UpdateApplicationStatus($input: UpdateApplicationStatusInput!) { updateApplicationStatus(input: $input) { id status } }",
  "variables": {
    "input": {
      "id": "paste-application-id-here",
      "status": "REJECTED"
    }
  }
}
```

---

## 8. Update Job Status

### Close a Job

```json
{
  "query": "mutation UpdateJobStatus($input: UpdateJobStatusInput!) { updateJobStatus(input: $input) { id title status } }",
  "variables": {
    "input": {
      "id": "paste-job-id-here",
      "status": "CLOSED"
    }
  }
}
```

---

## Complete Testing Workflow

### Step-by-Step Test Scenario

1. **Create a Recruiter**
   - Use "Create a Recruiter" mutation
   - Save the returned `id`

2. **Create an Applicant**
   - Use "Create an Applicant" mutation
   - Save the returned `id`

3. **Create Jobs**
   - Use "Create a Job" mutation with the recruiter's ID
   - Create 2-3 jobs
   - Save the job IDs

4. **Query All Jobs**
   - Verify jobs were created correctly

5. **Apply to Jobs**
   - Use the applicant's ID to apply to jobs
   - Try with and without cover letters

6. **Query Applications**
   - Check all applications
   - Check applications by job
   - Check applications by applicant

7. **Update Application Status**
   - Accept some applications
   - Reject others

8. **Close a Job**
   - Update job status to CLOSED
   - Try applying to a closed job (should fail)

---

## Common Errors and Solutions

### Error: "Only RECRUITERs can post jobs"
- Make sure you're using a user ID with `role: "RECRUITER"`

### Error: "Only APPLICANTs can apply to jobs"
- Make sure you're using a user ID with `role: "APPLICANT"`

### Error: "This job is no longer open"
- The job status is CLOSED. Use an OPEN job or reopen it.

### Error: "You have already applied to this job"
- Each applicant can only apply once per job (enforced by database constraint)

### Error: "User not found" or "Job not found"
- Double-check the IDs you're using in variables

---

## Advanced: Using GraphQL Variables in Postman

Instead of hardcoding values in the query string, use variables:

**Query Tab:**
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

**Variables Tab (in Postman):**
```json
{
  "input": {
    "name": "Test User",
    "email": "test@example.com",
    "role": "APPLICANT"
  }
}
```

This makes it easier to reuse queries and change values quickly!

---

## Testing Subscriptions (WebSocket)

For subscriptions, you'll need a WebSocket client. Postman doesn't support GraphQL subscriptions well. Use:
- **GraphQL Playground** (if you add it to your server)
- **Apollo Studio Sandbox**: https://studio.apollographql.com/sandbox
- **Altair GraphQL Client**: https://altairgraphql.dev/

### Example Subscription

```graphql
subscription OnApplicationCreated($jobId: ID) {
  applicationCreated(jobId: $jobId) {
    id
    status
    job {
      title
    }
    applicant {
      name
    }
  }
}
```

Connect to: `ws://localhost:4000/graphql`
