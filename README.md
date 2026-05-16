📚 Book Catalog Application

A full-stack Book Catalog application built using:

React + Vite
Node.js + Express
MongoDB
JWT Authentication
🚀 Features
User Registration & Login
JWT Authentication
Add / View Books
Responsive UI
REST API Integration
📁 Project Structure
project/
│
├── client/      # Frontend (React + Vite)
├── server/      # Backend (Node.js + Express)
└── README.md
⚙️ Run Project Locally
1. Clone Repository
git clone <your-github-repo-link>
cd <project-folder>
🖥️ Frontend Setup
Navigate to Client Folder
cd client
Install Dependencies
npm install
Create .env File

Inside client/.env

VITE_API_BASE=http://localhost:5000/api
Run Frontend
npm run dev

Frontend runs on:

http://localhost:5173
🛠️ Backend Setup

Open another terminal.

Navigate to Server Folder
cd server
Install Dependencies
npm install
🔐 Configure Backend Environment Variables

Create a .env file inside server/

Example:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
▶️ Run Backend Server
npm run dev

Backend runs on:

http://localhost:5000
🌐 API Base URL

Frontend uses:

http://localhost:5000/api

Example API Routes:

/api/books
/api/users/register
/api/users/login
📦 Build Frontend
cd client
npm run build

Production files will be generated inside:

client/dist
☁️ Deployment
Frontend Deployment Settings

If deploying frontend separately:

Root Directory: client
Build Command: npm run build
Publish Directory: dist

🔗 Live Demo

Frontend Live URL:
[https://book-catalog-2vkm.onrender.com]

👨‍💻 Author

© 2026 MOHAMMED NUSRATULLA