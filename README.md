# blog-cms

📘 Blog Application — Setup Guide

This project contains:

Frontend: React.js

Backend: ASP.NET Core Web API

Database: SQL Server (script included in frontend/public/db/blog_database.sql)

Follow the steps below to run the full project locally.

🚀 Prerequisites

Before starting, install:

=========Backend Requirements

=> .NET 8 SDK

=> SQL Server (LocalDB / Developer / Docker)

=> SQL Server Management Studio (SSMS) or Azure Data Studio

=> Frontend Requirements

=> Node.js (v18+)

=> npm or yarn

🗄️ 1. Database Setup
Step 1 — Open the SQL script

=======Go to:

==> frontend/public/db/blog_database.sql


==> Open the file in Azure Data Studio or SSMS.

Step 2 — Create the Database

Run:

CREATE DATABASE BlogDB;
GO
USE BlogDB;
GO

Step 3 — Run all table creation queries

==> Copy and execute the full SQL script to generate all tables.

🔧 2. Backend Setup (ASP.NET Core)
Step 1 — Go to backend folder
cd backend

Step 2 — Update DB connection string

Open:

==> appsettings.json


Update:

"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Database=BlogDB;Trusted_Connection=True;MultipleActiveResultSets=true"
}


For Mac using Docker SQL Server:

"DefaultConnection": "Server=localhost,1433;Database=BlogDB;User Id=sa;Password=YourPassword123;"

Step 3 — Restore & Run API
dotnet restore
dotnet build
dotnet run


==> Backend will start on:

https://localhost:5001


or

http://localhost:5000

🌐 3. Frontend Setup (React)
Step 1 — Go to frontend folder
cd frontend

Step 2 — Install dependencies
npm install

Step 3 — Configure API URL

Inside:

src/config.js


Example:

export const API_BASE_URL = "https://localhost:5001/api";

Step 4 — Run frontend
npm start


React app will run on:

http://localhost:3000

🔗 API Endpoints
Blogs
GET    /api/blogs
GET    /api/blogs/{id}
POST   /api/blogs
PUT    /api/blogs/{id}
DELETE /api/blogs/{id}

Comments
POST /api/comments/create
GET  /api/comments/blog/{blogId}

📂 Project Structure
root/
│── backend/            → ASP.NET Core API
│── frontend/           → React app
│── frontend/public/db  → SQL script file

✔️ Running the Full Project

Start SQL Server

Run SQL script (creates BlogDB + tables)

Start Backend (dotnet run)

Start Frontend (npm start)

Open browser → http://localhost:3000

📝 Notes

Thumbnails uploaded from backend are stored inside:

backend/wwwroot/uploads/blogs


React accesses images directly via:

http://localhost:5001/uploads/blogs/filename.jpg
