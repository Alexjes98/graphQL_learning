# Postman Step-by-Step Testing Guide

## ✅ Prerequisites Complete

Your database is now seeded with test data! You can start testing immediately.

---

## 🎯 Method 1: Test with Seeded Data (Easiest)

### Step 1: Get All Users

**Setup in Postman:**
- Method: `POST`
- URL: `http://localhost:4000/graphql`
- Headers: `Content-Type: application/json`
- Body (raw JSON):

```json
{
  "query": "{ users { id name email role } }"
}
```

**Click Send**

**Expected Response:**
```json
{
  "data": {
    "users": [
      {
        "id": "abc-123-def",
        "name": "John Recruiter",
        "email": "john@techcorp.com",
        "role": "RECRUITER"
      },
      {
        "id": "xyz-456-uvw",
        "name": "Jane Developer",
        "email": "jane@email.com",
        "role": "APPLICANT"
      },
      ...
    ]
  }
}
```

**📝 Copy one RECRUITER id and one APPLICANT id for later steps**

---

### Step 2: Get All Jobs

**Body:**
```json
{
  "query": "{ jobs { id title company location status postedBy { name } } }"
}
```

**Expected Response:**
```json
{
  "data": {
    "jobs": [
      {
        "id": "job-123-abc",
        "title": "Senior Software Engineer",
        "company": "Tech Corp",
        "location": "San Francisco, CA",
        "status": "OPEN",
        "postedBy": {
          "name": "John Recruiter"
        }
      },
      ...
    ]
  }
}
```

**📝 Copy one OPEN job id**

---

### Step 3: View Job Details with Applications

**Body:**
```json
{
  "query": "query GetJob($id: ID!) { job(id: $id) { id title description company location status applications { id status applicant { name email } coverLetter } } }",
  "variables": {
    "id": "PASTE_JOB_ID_HERE"
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "job": {
      "id": "job-123-abc",
      "title": "Senior Software Engineer",
      "description": "We are looking for...",
      "company": "Tech Corp",
      "location": "San Francisco, CA",
      "status": "OPEN",
      "applications": [
        {
          "id": "app-789-xyz",
          "status": "PENDING",
          "applicant": {
            "name": "Jane Developer",
            "email": "jane@email.com"
          },
          "coverLetter": "I am very interested..."
        }
      ]
    }
  }
}
```

---

### Step 4: Create a New Application

**Body:**
```json
{
  "query": "mutation ApplyToJob($input: ApplyToJobInput!) { applyToJob(input: $input) { id status job { title } applicant { name } } }",
  "variables": {
    "input": {
      "jobId": "PASTE_OPEN_JOB_ID",
      "applicantId": "PASTE_APPLICANT_ID",
      "coverLetter": "I am excited about this opportunity!"
    }
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "applyToJob": {
      "id": "new-app-id",
      "status": "PENDING",
      "job": {
        "title": "Senior Software Engineer"
      },
      "applicant": {
        "name": "Jane Developer"
      }
    }
  }
}
```

---

### Step 5: Update Application Status

**Body:**
```json
{
  "query": "mutation UpdateApplicationStatus($input: UpdateApplicationStatusInput!) { updateApplicationStatus(input: $input) { id status job { title } applicant { name } } }",
  "variables": {
    "input": {
      "id": "PASTE_APPLICATION_ID",
      "status": "ACCEPTED"
    }
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "updateApplicationStatus": {
      "id": "app-789-xyz",
      "status": "ACCEPTED",
      "job": {
        "title": "Senior Software Engineer"
      },
      "applicant": {
        "name": "Jane Developer"
      }
    }
  }
}
```

---

## 🎯 Method 2: Create Everything from Scratch

### Step 1: Create a Recruiter

**Body:**
```json
{
  "query": "mutation { createUser(input: { name: \"Alex Recruiter\", email: \"alex@newcompany.com\", role: RECRUITER }) { id name email role } }"
}
```

**Response:**
```json
{
  "data": {
    "createUser": {
      "id": "new-recruiter-id",
      "name": "Alex Recruiter",
      "email": "alex@newcompany.com",
      "role": "RECRUITER"
    }
  }
}
```

**📝 Save this ID as RECRUITER_ID**

---

### Step 2: Create an Applicant

**Body:**
```json
{
  "query": "mutation { createUser(input: { name: \"Sam Developer\", email: \"sam@example.com\", role: APPLICANT }) { id name email role } }"
}
```

**📝 Save this ID as APPLICANT_ID**

---

### Step 3: Create a Job

**Body:**
```json
{
  "query": "mutation CreateJob($input: CreateJobInput!) { createJob(input: $input) { id title company status } }",
  "variables": {
    "input": {
      "title": "DevOps Engineer",
      "description": "Looking for someone with Kubernetes and AWS experience",
      "company": "Cloud Startup",
      "location": "Remote",
      "postedById": "PASTE_RECRUITER_ID_HERE"
    }
  }
}
```

**📝 Save the returned job ID**

---

### Step 4: Apply to the Job

**Body:**
```json
{
  "query": "mutation ApplyToJob($input: ApplyToJobInput!) { applyToJob(input: $input) { id status } }",
  "variables": {
    "input": {
      "jobId": "PASTE_JOB_ID",
      "applicantId": "PASTE_APPLICANT_ID",
      "coverLetter": "I have 5 years of DevOps experience!"
    }
  }
}
```

---

## 🧪 Test Error Cases

### Error 1: Applicant Tries to Post Job

**Body:**
```json
{
  "query": "mutation { createJob(input: { title: \"Test\", description: \"Test\", company: \"Test\", location: \"Test\", postedById: \"APPLICANT_ID\" }) { id } }"
}
```

**Expected Error:**
```json
{
  "errors": [
    {
      "message": "Only RECRUITERs can post jobs."
    }
  ]
}
```

---

### Error 2: Recruiter Tries to Apply

**Body:**
```json
{
  "query": "mutation { applyToJob(input: { jobId: \"JOB_ID\", applicantId: \"RECRUITER_ID\" }) { id } }"
}
```

**Expected Error:**
```json
{
  "errors": [
    {
      "message": "Only APPLICANTs can apply to jobs."
    }
  ]
}
```

---

### Error 3: Apply to Same Job Twice

Run the same apply mutation twice with the same jobId and applicantId.

**Expected Error:**
```json
{
  "errors": [
    {
      "message": "You have already applied to this job."
    }
  ]
}
```

---

### Error 4: Apply to Closed Job

First, close a job:
```json
{
  "query": "mutation { updateJobStatus(input: { id: \"JOB_ID\", status: CLOSED }) { id status } }"
}
```

Then try to apply:
```json
{
  "query": "mutation { applyToJob(input: { jobId: \"CLOSED_JOB_ID\", applicantId: \"APPLICANT_ID\" }) { id } }"
}
```

**Expected Error:**
```json
{
  "errors": [
    {
      "message": "This job is no longer open."
    }
  ]
}
```

---

## 📊 Complex Queries

### Get User with All Relations

**Body:**
```json
{
  "query": "query GetUser($id: ID!) { user(id: $id) { id name email role createdAt postedJobs { id title company status applications { id status } } applications { id status job { title company } coverLetter } } }",
  "variables": {
    "id": "USER_ID"
  }
}
```

This shows:
- User details
- All jobs they posted (if recruiter)
- All applications for those jobs
- All jobs they applied to (if applicant)

---

### Get Applications by Job

**Body:**
```json
{
  "query": "query GetApplicationsByJob($jobId: ID!) { applicationsByJob(jobId: $jobId) { id status createdAt applicant { name email } coverLetter } }",
  "variables": {
    "jobId": "JOB_ID"
  }
}
```

---

### Get Applications by Applicant

**Body:**
```json
{
  "query": "query GetApplicationsByApplicant($applicantId: ID!) { applicationsByApplicant(applicantId: $applicantId) { id status createdAt job { title company location status } coverLetter } }",
  "variables": {
    "applicantId": "APPLICANT_ID"
  }
}
```

---

## 💡 Pro Tips

### 1. Use Postman Variables

Create environment variables in Postman:
- `baseUrl` = `http://localhost:4000/graphql`
- `recruiterId` = (paste actual ID)
- `applicantId` = (paste actual ID)
- `jobId` = (paste actual ID)

Then use `{{baseUrl}}`, `{{recruiterId}}`, etc. in your requests.

### 2. Save Requests

After testing, save each request in Postman:
- Click **Save** button
- Organize in folders (Users, Jobs, Applications)
- Add descriptions

### 3. Use Tests Tab

Add automatic checks in Postman's "Tests" tab:

```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("No errors", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.errors).to.be.undefined;
});

pm.test("Has data", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.data).to.exist;
});
```

### 4. Chain Requests

Use Postman's "Pre-request Script" to automatically use IDs from previous requests:

```javascript
// Save ID from response
pm.environment.set("lastUserId", pm.response.json().data.createUser.id);
```

Then use `{{lastUserId}}` in the next request!

---

## 🎉 You're Ready!

You now have:
- ✅ Database with test data
- ✅ Server running
- ✅ All example requests
- ✅ Error case tests
- ✅ Complex query examples

Start testing and have fun! 🚀
