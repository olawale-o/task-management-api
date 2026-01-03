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
- **Integration Testing**: Expand the test suite beyond service unit tests to include E2E (End-to-End) tests using Supertest.

- **API Documentation**: Integrate Swagger (OpenAPI) to provide an interactive UI for API exploration and testing.

- **Soft Deletes**: Implement a deletedAt field instead of permanent deletion to allow for data recovery.

- **Advanced Filtering**: Add pagination and sorting (e.g., sort by dueDate) to the task fetching endpoint.

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
