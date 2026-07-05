# Research Paper Management Web Application

A complete production-ready Research Paper Management system built with Express.js and MongoDB.

## Features

- **🔐 Authentication**
  - Session-based authentication with `express-session` and `connect-mongo`.
  - Secure password hashing using `bcryptjs`.
  - Role-based access control (User vs. Admin).
- **🏠 Dashboard**
  - Responsive, beautiful UI designed with Tailwind CSS and FontAwesome.
  - Quick stats (Total Papers, Total Users, Recent Uploads, Storage Used).
  - Visual charts using `Chart.js` (Bar chart for uploads per month, Pie chart for categories).
- **📄 CRUD Operations for Papers**
  - Upload PDF research papers (stored via `multer`).
  - Searchable, sortable, and filterable data tables.
  - View paper details with an integrated PDF preview.
  - Edit metadata and delete papers.
- **👥 User Management & Profile**
  - Admins can view all users, change roles, and delete accounts.
  - Users can update their profile information and change passwords securely.

## Built With

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Frontend:** EJS (Templating), Tailwind CSS (CDN), Chart.js
- **Uploads:** Multer
- **Auth & Session:** express-session, connect-mongo, bcryptjs
- **Others:** dotenv, express-flash, method-override

---

## 🚀 Setup & Installation (Running Locally)

### 1. Prerequisites
- **Node.js:** Ensure you have Node.js installed (v14+ recommended).
- **MongoDB:** You can use a local MongoDB instance or MongoDB Atlas.

### 2. Install Dependencies
Open your terminal in the project directory and run:
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root of the project (or copy `.env.example`):
```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/research_papers_db
SESSION_SECRET=your_super_secret_session_key
```
*(If using MongoDB Atlas, replace the MONGODB_URI with your Atlas connection string)*

### 4. Start the Application
For development (auto-restarts on code change):
```bash
npm run dev
```
For production:
```bash
npm start
```

Your app should now be running on [http://localhost:3000](http://localhost:3000).

---

## ☁️ MongoDB Atlas Connection Setup

If you want to host your database on the cloud instead of locally:
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create an account/log in.
2. Build a Database (Choose the free shared tier).
3. Under **Security > Database Access**, create a database user (e.g., `dbUser` with a secure password).
4. Under **Security > Network Access**, add your IP address (or `0.0.0.0/0` to allow access from anywhere).
5. Go to **Database > Connect > Connect your application**.
6. Copy the connection string provided. It will look like this:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
7. Paste this string into your `.env` file as `MONGODB_URI`.
8. Replace `<username>` and `<password>` with the database user credentials you created in step 3 (do NOT include the `<` `>`). Ensure you specify the database name before the `?` (e.g., `...net/my_database?retryWrites...`).

---

## 📦 Step-by-Step GitHub Upload Instructions

To upload your project to GitHub:

1. **Initialize Git Repository**
   Make sure you are in the project root folder (`cd /path/to/project`).
   ```bash
   git init
   ```

2. **Stage your files for commit**
   The provided `.gitignore` file already excludes `node_modules`, `.env`, and uploaded PDFs.
   ```bash
   git add .
   ```

3. **Commit your changes**
   ```bash
   git commit -m "Initial commit: Research Paper Management System"
   ```

4. **Create a GitHub Repository**
   - Go to [GitHub](https://github.com/) and create a new repository.
   - Do NOT initialize with a README, .gitignore, or license (leave it completely empty).

5. **Link Local Repo to GitHub & Push**
   Copy the commands provided by GitHub under "...or push an existing repository from the command line". It looks like this:
   ```bash
   git remote add origin https://github.com/YourUsername/YourRepoName.git
   git branch -M main
   git push -u origin main
   ```

You're all set! Your code is now live on GitHub and the local development server is ready.
