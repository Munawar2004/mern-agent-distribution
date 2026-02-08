# mern-agent-distribution
MERN Agent Distribution Application
📌 Project Overview

This is a MERN Stack application built as part of a machine test.
The application allows an Admin to manage agents, upload CSV/Excel files, and automatically distribute records equally among agents.

✨ Key Features

Admin authentication using JWT

Add and manage agents (maximum 5 per admin)

Upload CSV / XLS / XLSX files

Validate file format and structure

Automatically distribute records among agents

View distributed data per agent

🛠 Tech Stack

Frontend

React (Vite)

Axios

CSS

Backend

Node.js

Express.js

MongoDB (Mongoose)

JWT Authentication

Multer (file uploads)

csv-parser, xlsx

📂 Project Structure
mern-agent-distribution/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── styles/
│   └── main.jsx
│
├── .gitignore
└── README.md

⚙️ Backend Setup & Execution
1️⃣ Navigate to backend directory
cd backend

2️⃣ Install dependencies
npm install

3️⃣ Create environment file

Create a .env file inside the backend folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


Example (local MongoDB):

MONGO_URI=mongodb://127.0.0.1:27017/agent-distribution

4️⃣ Start backend server
npm start


✅ Expected output:

MongoDB connected
Server running on port 5000


Backend URL:

http://localhost:5000

🎨 Frontend Setup & Execution
1️⃣ Navigate to frontend directory
cd frontend

2️⃣ Install dependencies
npm install

3️⃣ Start frontend server
npm run dev


✅ Expected output:

Local: http://localhost:5173


Open in browser:

http://localhost:5173

🔐 Application Workflow

Admin Login

Login using email and password

JWT-based authentication

Agent Management

Add agents (maximum 5 per admin)

Mobile number includes country code (e.g. +91 9876543210)

File Upload

Supported formats: .csv, .xls, .xlsx

Required columns:

FirstName, Phone, Notes


Automatic Distribution

Records distributed equally among 5 agents

Remaining records distributed sequentially

Data stored in MongoDB

View Assigned Data

Click an agent to view assigned records

Data is admin-specific
🚀 Advancements & Future Enhancements
1️⃣ Admin-Based Data Isolation (Multi-Tenant Support)

Currently, the system is designed so that each admin can have their own isolated data.

Enhancement:

Each agent and assigned record is linked to the logged-in admin using adminId

Data is fetched based on the JWT token

One admin cannot see or modify another admin’s agents or records

Benefits:

Supports multiple admins in the same system

Ensures data security and privacy

Scales well for enterprise use cases

Use Case:

Multiple companies can use the same platform without data overlap.

2️⃣ Agent Removal & Dynamic Redistribution

Enhancement:

Admin can delete agents directly from the dashboard

On deletion:

Agent is removed from the system

Assigned records are cleared or can be redistributed

UI updates instantly without page refresh

Benefits:

Full control over agent lifecycle

Cleaner data management

Improved user experience

Future Improvement:

Automatically reassign an agent’s data to remaining agents

Prevent deletion if agent has active assignments
