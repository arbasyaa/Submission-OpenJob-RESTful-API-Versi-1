# OpenJob RESTful API V1

Submission project for **OpenJob RESTful API Versi 1** in the **Coding Camp by DBS Foundation**.

OpenJob is a RESTful API for managing job vacancies and the supporting entities around a job portal workflow, including users, authentication, companies, categories, jobs, applications, bookmarks, documents, and profile data.

## Project Purpose

This project is built to provide a backend service for a job portal platform. The API supports the core flows needed in a hiring system:

- user registration and authentication
- company and category management
- job vacancy management
- job application flow
- bookmark management
- document upload and retrieval
- profile data access for authenticated users

The API is designed to be consumed by a frontend application or API client such as Postman.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JSON Web Token (JWT)
- **Password Hashing**: bcrypt
- **Validation**: Joi
- **File Upload**: Multer
- **Migration Tool**: node-pg-migrate
- **Environment Management**: dotenv

## Database

This project uses **PostgreSQL** as the database. The schema contains tables for:

- users
- authentications
- companies
- categories
- jobs
- applications
- bookmarks
- documents

The live database used in development/testing stores identifiers as string-based IDs with entity prefixes such as `user-...`, `company-...`, and `job-...`.

## Default Port

The application runs on:

- **Host**: `localhost`
- **Port**: `3000`

If you want to change the port, update the `PORT` value in `.env`.

## Total Endpoints

This API has **40 total endpoints**.

Endpoint distribution by module:

- Users: 2
- Authentications: 3
- Companies: 5
- Categories: 5
- Jobs: 10
- Applications: 7
- Bookmarks: 1
- Documents: 4
- Profile: 3

## Main Features

- RESTful architecture with clear route separation
- JWT-based protected routes
- Input validation for request payloads
- Role-aware data flow for authenticated resources
- File upload support for documents
- Structured error handling with consistent API responses

## Project Structure

```bash
src/
  config/
  controllers/
  errors/
  middlewares/
  migrations/
  routes/
  utils/
  validators/
uploads/
```

## Available Scripts

- `npm run start` - run the application in production mode
- `npm run start:dev` - run the application with nodemon for development
- `npm run migrate` - run database migrations

## Installation

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables in `.env`.

3. Run database migrations:

```bash
npm run migrate
```

4. Start the server:

```bash
npm run start
```

For development mode:

```bash
npm run start:dev
```

## Environment Variables

Example `.env` configuration:

```env
HOST=localhost
PORT=3000
PGUSER=your_postgres_user
PGPASSWORD=your_postgres_password
PGDATABASE=your_database_name
PGHOST=localhost
PGPORT=5432
ACCESS_TOKEN_KEY=your_access_token_secret
REFRESH_TOKEN_KEY=your_refresh_token_secret
```

## Notes

- Authentication is required for protected routes.
- Document uploads are stored in the `uploads/` directory.
- The API uses consistent JSON response formatting for success and error cases.
