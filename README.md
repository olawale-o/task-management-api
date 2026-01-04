# Task Management API

## Description

A nestjs a API for task management

## Technical Requirements
- Framework: NestJS
- Language: TypeScript
- Database: MongoDB
- Authentication: API key based auth

## Project setup

- Unzip the project folder.

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# test coverage
$ npm run test:cov
```

## ENDPOINT
**ALL ENDPOINTS WERE TESTED VIA POSTMAN CLIENT**
- To create user account
```
POST `http://localhost:3000/api/v1/auth`
payload
{
  username: "username",
  password: "password",
  email: "email"
}
```
```
- To authenticate user
POST `http://localhost:3000/api/v1/auth/login`
payload
{
  username: "username or email",
  password: "password",
}
```
```
- To create task(s)
POST `http://localhost:3000/api/v1/tasks`
payload
[
  {
    title: "title", (required)
    description: "dsecription", (optional)
    status: "pending", (must be pending, in_progress or completed)
    dueDate: "2020-01-01", (optional)
  }
]
```
```
- To get a task
GET `http://localhost:3000/api/v1/tasks/:id`
```
```
- To get all tasks
GET `http://localhost:3000/api/v1/tasks?limit=5`
```
```
- To filter all tasks by status
GET `http://localhost:3000/api/v1/tasks?limit=5&status=completed`
```
```
- To delete a task
DELETE `http://localhost:3000/api/v1/tasks/:id`
```
```
- To update a task only
PUT `http://localhost:3000/api/v1/tasks/:id`
payload
{
  title: "title"
  description: "dsecription"
  "status": "pending", (must be pending, in_progress or completed)
  "dueDate": "2020-01-01"
}
```
```
- To update a task status only
**PUT** `http://localhost:3000/api/v1/tasks/:id/status`
payload
{
  title: "title",
  description: "dsecription",
  status: "pending",
  dueDate: "2020-01-01"
}
```

## Key Decision
- **Business Logic Guard**: I implemented a specific check in the update and delete methods of the Task Service to verify the status of a task before proceeding. If a task is completed, the API returns a 400 Bad Request or 403 Forbidden to enforce the business rule.

- **Validation**: Used class-validator to ensure that for bulk creation, every object in the array meets the required schema (e.g., title is present).

**Service-Level Unit Tests**: Focused testing efforts on the Task related services and Auth Service to ensure the "completed tasks cannot be edited/deleted" logic and the "status filtering" logic are 100% reliable.

## Assumptions Made
 - **Global Task Pool**: I assumed a "Shared Access" model where any authenticated user has the authority to Manage (CRUD) any task in the system. Tasks are not currently bound to the specific user who created them.

- **Bulk Creation**: Assumed that the "Multiple tasks at once" requirement implies an array of task objects sent to a single POST endpoint.

- **Simple Auth**: Used a standard JWT strategy to verify that a request is coming from a registered user before allowing access to the global task operation.

## Follow up Question

### How would you scale this service?
- **Horizontal Scaling**: Deploy the NestJS application as a stateless container (Docker) across multiple instances using a Load Balancer (Digital Ocean).

- **Database Optimization**: Implement indexing on taskId and status fields in MongoDB. For extreme growth, utilize MongoDB Atlas sharding.

- **Caching**: Use a Redis layer to cache frequent "Get Tasks" queries to reduce database I/O.

### How would you handle background jobs?
- **Queue System**: Use BullMQ with a Redis backend. This allows offloading heavy tasks (like sending email notifications or generating PDF reports) from the main event loop.

- **Retries and Concurrency**: BullMQ provides built-in support for job retries, delayed jobs, and controlling the number of concurrent workers.

### What would you improve with more time?
### User-Task Ownership:

**Current State**: The API currently operates on a "Global Task Pool" model where any authenticated user can CRUD  task.

**Improvement**: I would modify the Task schema to include a createdBy field (storing the ObjectId of the User).

**Logic Change**: I would update the findOne, update, and delete methods to ensure the userId from the JWT payload matches the createdBy field on the task. This would prevent users from accidentally or maliciously modifying tasks that don't belong to them.

### Expanded Testing:

While service-level unit tests are implemented, I would add E2E (End-to-End) tests using Supertest to verify that the AuthGuards and ValidationPipes are working correctly in the full request-response lifecycle.

### Automated Documentation:

Implement Swagger (OpenAPI) via @nestjs/swagger. This would allow other developers or stakeholders to view and test all endpoints (including the bulk-create feature) through a web interface without needing Postman.

### Soft Deletes:

Instead of permanently removing a task from MongoDB, I would add a deletedAt timestamp. This allows for data recovery and better audit trails for the business.

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
