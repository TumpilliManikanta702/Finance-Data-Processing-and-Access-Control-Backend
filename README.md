# Finance Data Processing and Access Control Backend

A production-ready RESTful API for a Finance Dashboard built with Node.js, Express, and MongoDB.

## Features

- **Architecture:** Clean, modular structure separating Controllers, Services, Routes, and Models.
- **Authentication & Authorization:** Secure JWT-based authentication combined with Role-Based Access Control (RBAC). Roles include Viewer, Analyst, and Admin.
- **Data Management:** Thorough CRUD APIs for financial records equipped with server-side pagination, sorting, search (category/description), and filtering (date, type, category).
- **Analytics:** High-performance MongoDB aggregation pipelines to compute overall stats, category aggregations, and monthly trends.
- **Validation:** Strict payload and parameter validation using Joi.
- **Error Handling:** Centralized application-wide error handling middleware returning standardized JSON responses.

## Prerequisites

- Node.js >= 18
- MongoDB >= 5

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment configuration:**
   Duplicate `.env.example` as `.env` and adjust the variables, notably `MONGODB_URL` and `JWT_SECRET`.
   ```bash
   cp .env.example .env
   ```

3. **Start the application:**

   **Locally:**
   ```bash
   npm run dev
   ```

   **Using Docker Compose:**
   ```bash
   docker-compose up -d
   ```

## Roles & Permissions

- **Admin:** Full management access. Can create, update, and manage financial records and users (including assigning roles and setting active/inactive status).
- **Analyst:** Can view financial records and access detailed insights (category-wise totals and trends).
- **Viewer:** Can only view basic dashboard data (overall stats and recent activity). Cannot view detailed records list or modify any data.

## API Endpoints

Once the application is running, navigate to the Swagger UI page:
[http://localhost:3000/api-docs](http://localhost:3000/api-docs)

For detailed API usage and request examples, see `postman_collection.json` provided at the repository root.

## Assumptions & Decisions

- **Role Definitions:** Roles are strictly enforced via middleware. A `Viewer` can only access aggregate dashboard data, while an `Analyst` can view the raw record list and detailed insights. Only `Admin` has write permissions.
- **Data Persistence:** MongoDB is used for its flexible schema, which is well-suited for financial records that might have varying metadata.
- **Soft Deletes:** Deleting a record marks it as `isDeleted: true`. This maintains audit trails and prevents accidental data loss while excluding them from active dashboard views and aggregations.
- **User Status:** The `isActive` flag allows admins to revoke access without deleting the user's historical audit trail (records they created).

## Bonus Implementations Suggested

- **Caching (Redis):** Can be integrated inside services (`getDashboardStats`) to heavily boost performance on analytics.
- **Microservices:** For significantly massive apps, separate the Auth service and Analytics service.
- **GraphQL:** Great alternative if the frontend requires heavily customized fields from multiple disparate sources simultaneously.
