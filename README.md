# GraphQL Job Board API

A full-stack GraphQL API for a job board application with users, jobs, and applications. Built with Node.js, Apollo Server, Prisma ORM, and PostgreSQL.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start database
docker compose up -d

# 3. Run migrations
npm run db:migrate

# 4. Seed test data (optional)
npm run db:seed

# 5. Start server
npm run dev
```

Server runs at: **http://localhost:4000/graphql**

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Fast copy-paste examples
- **[POSTMAN_STEP_BY_STEP.md](POSTMAN_STEP_BY_STEP.md)** - Detailed Postman walkthrough
- **[POSTMAN_GUIDE.md](POSTMAN_GUIDE.md)** - Complete API reference
- **[TESTING_README.md](TESTING_README.md)** - Comprehensive testing guide
- **[postman_collection.json](postman_collection.json)** - Import into Postman

## 🏗️ Architecture

### Tech Stack
- **GraphQL** - API query language
- **Apollo Server** - GraphQL server
- **Prisma** - Type-safe ORM
- **PostgreSQL** - Database
- **TypeScript** - Type safety
- **Docker** - Database containerization

### Project Structure
```
├── src/
│   ├── schema/
│   │   ├── objects/          # GraphQL type definitions
│   │   │   ├── user/
│   │   │   │   ├── index.ts
│   │   │   │   ├── resolvers.ts
│   │   │   │   └── type-defs.graphql
│   │   │   ├── job/
│   │   │   └── application/
│   │   ├── queries/          # Query resolvers
│   │   ├── mutations/        # Mutation resolvers
│   │   └── subscriptions/    # Subscription resolvers
│   ├── generated/            # Prisma client (auto-generated)
│   ├── index.ts             # Server entry point
│   ├── prisma.ts            # Prisma client instance
│   ├── pubsub.ts            # PubSub for subscriptions
│   └── types.ts             # TypeScript types
├── prisma/
│   ├── schema.prisma        # Database schema
│   ├── seed.ts              # Seed script
│   └── migrations/          # Database migrations
├── docker-compose.yml       # PostgreSQL container
└── postman_collection.json  # API test collection
```

## 📊 Data Model

### User
- **Roles:** `RECRUITER` | `APPLICANT`
- Recruiters can post jobs
- Applicants can apply to jobs

### Job
- **Status:** `OPEN` | `CLOSED`
- Posted by recruiters
- Can have multiple applications

### Application
- Links applicant to job
- **Status:** `PENDING` | `ACCEPTED` | `REJECTED`
- Optional cover letter
- Unique constraint: one application per applicant per job

## 🔧 Available Scripts

```bash
# Development
npm run dev              # Start dev server with hot reload
npm run build            # Build TypeScript
npm start                # Start production server

# Database
npm run db:generate      # Generate Prisma client
npm run db:migrate       # Run migrations
npm run db:seed          # Seed test data
npm run db:studio        # Open Prisma Studio (GUI)

# Testing
# Use Postman with provided collection
```

## 🧪 Testing

### Import Postman Collection

1. Open Postman
2. Click **Import**
3. Select `postman_collection.json`
4. Start testing!

### Quick Test

```bash
# Get all users
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "{ users { id name email role } }"}'
```

### Prisma Studio

Visual database browser:
```bash
npm run db:studio
```
Opens at: http://localhost:5555

## 📝 Example Queries

### Create User
```graphql
mutation {
  createUser(input: {
    name: "John Doe"
    email: "john@example.com"
    role: APPLICANT
  }) {
    id
    name
    email
    role
  }
}
```

### Create Job
```graphql
mutation {
  createJob(input: {
    title: "Software Engineer"
    description: "Great opportunity"
    company: "Tech Corp"
    location: "San Francisco"
    postedById: "recruiter-id"
  }) {
    id
    title
    company
    status
  }
}
```

### Apply to Job
```graphql
mutation {
  applyToJob(input: {
    jobId: "job-id"
    applicantId: "applicant-id"
    coverLetter: "I'm interested!"
  }) {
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

### Get Jobs with Applications
```graphql
query {
  jobs {
    id
    title
    company
    status
    applications {
      id
      status
      applicant {
        name
        email
      }
    }
  }
}
```

## 🔐 Business Rules

- ✅ Only recruiters can post jobs
- ✅ Only applicants can apply to jobs
- ✅ Can't apply to closed jobs
- ✅ Can't apply to same job twice
- ✅ Email must be unique per user

## 🌐 API Endpoints

### HTTP (Queries & Mutations)
- **URL:** `http://localhost:4000/graphql`
- **Method:** `POST`
- **Headers:** `Content-Type: application/json`

### WebSocket (Subscriptions)
- **URL:** `ws://localhost:4000/graphql`
- **Protocol:** `graphql-ws`

## 🔔 Subscriptions

Subscribe to new applications:

```graphql
subscription {
  applicationCreated(jobId: "optional-job-id") {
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

Use a WebSocket client like:
- Apollo Studio Sandbox
- Altair GraphQL Client
- GraphQL Playground

## 🐳 Docker

### Start Database
```bash
docker compose up -d
```

### Stop Database
```bash
docker compose down
```

### Reset Database (deletes all data)
```bash
docker compose down -v
docker compose up -d
npm run db:migrate
npm run db:seed
```

## 🛠️ Environment Variables

Create `.env` file (already configured):
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/graphql_db?schema=public"
PORT=4000
```

## 📦 Dependencies

### Production
- `@apollo/server` - GraphQL server
- `@prisma/client` - Database client
- `@prisma/adapter-pg` - PostgreSQL adapter
- `graphql` - GraphQL implementation
- `express` - HTTP server
- `graphql-subscriptions` - PubSub for subscriptions
- `graphql-ws` - WebSocket support

### Development
- `prisma` - Database toolkit
- `typescript` - Type safety
- `tsx` - TypeScript execution
- `@types/*` - Type definitions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

ISC

## 🆘 Troubleshooting

### Database connection error
```bash
# Check if database is running
docker compose ps

# Restart database
docker compose restart
```

### Port already in use
```bash
# Change PORT in .env or kill process
lsof -ti:4000 | xargs kill -9
```

### Prisma client not found
```bash
npm run db:generate
npm run build
```

### Need fresh start
```bash
docker compose down -v
rm -rf node_modules
npm install
docker compose up -d
npm run db:migrate
npm run db:seed
npm run dev
```

## 📞 Support

For detailed testing instructions, see:
- [POSTMAN_STEP_BY_STEP.md](POSTMAN_STEP_BY_STEP.md)
- [TESTING_README.md](TESTING_README.md)

---

**Built with ❤️ using GraphQL, Prisma, and TypeScript**
