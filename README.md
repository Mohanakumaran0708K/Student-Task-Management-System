# Student Task Management System (STMS)

A student task management application built with React, Vite, Tailwind CSS, ASP.NET Core Web API, Entity Framework Core, and Microsoft SQL Server Express.

## Project layout

- `frontend/` — React and Vite client
- `backend/StudentTaskManagement.API/` — .NET 10 Web API

## Prerequisites

- .NET 10 SDK
- Node.js and npm
- SQL Server Express

## Database configuration

The API uses SQL Server with Windows Authentication. Configure `ConnectionStrings:DefaultConnection` using an environment variable or a local `appsettings.Development.json` file. The development settings file is intentionally ignored by Git.

For example, add this to `backend/StudentTaskManagement.API/appsettings.Development.json` and replace the server address and port with your local SQL Server TCP endpoint:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=tcp:127.0.0.1,1433;Database=StudentTaskManagementDB;Trusted_Connection=True;Encrypt=True;TrustServerCertificate=True;"
  }
}
```

The initial EF Core migration is in `backend/StudentTaskManagement.API/Migrations`. Apply pending migrations with `dotnet ef database update`; create future schema changes with `dotnet ef migrations add <MigrationName>`.

## Run locally

Start the API:

```powershell
cd backend/StudentTaskManagement.API
dotnet run
```

Start the frontend in another terminal:

```powershell
cd frontend
npm ci
npm run dev
```

The API allows browser requests from `http://localhost:5173` in development. Configure other trusted origins under `Frontend:Origins`.

## API routes

- Students: `GET`, `GET by id`, `POST`, `PUT`, and `DELETE` under `/api/students`
- Tasks: `GET`, `GET by id`, `GET by student`, `POST`, `PUT`, `DELETE`, and `PATCH complete` under `/api/tasks`
- Task search and filters: `/api/tasks?search=...&status=...&priority=...`
- Dashboard statistics: `GET /api/dashboard/stats`
