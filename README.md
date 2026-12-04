# 🚀 SkillSphere – Learning & Career Development Platform

<p align="center">
  <strong>Learn. Grow. Achieve.</strong>
</p>

<p align="center">
  A Full-Stack Learning Management Platform built with React.js, Laravel, and TiDB Cloud.
</p>

<p align="center">
  <a href="https://skill-sphere-eta-six.vercel.app/">🌐 Live Demo</a> •
  <a href="https://github.com/shivamsccs2024-java/SkillSphere">💻 GitHub Repository</a>
</p>

---

## 📌 About The Project

SkillSphere is a full-stack Learning and Career Development Platform designed to help students explore courses, enroll in learning programs, and develop their professional skills through structured learning paths.

The platform provides separate experiences for administrators and students, making course management and learning activities easier to manage.

The application is developed using React.js for the frontend, Laravel REST APIs for the backend, and TiDB Cloud for database management.

---

## 📸 Application Screenshots

Explore the SkillSphere application through the screenshots below.

### 🏠 Home Page

![Home Page](screenshots/home.png)

### 📝 User Registration

![Register Page](screenshots/register.png)

### 🔐 Login Page

![Login Page](screenshots/login.png)

### 🎓 Student Dashboard

![Student Dashboard](screenshots/student-dashboard.png)

### ⚙️ Admin Dashboard

![Admin Dashboard](screenshots/admin-dashboard.png)

### 📚 Course Listing

![Course Listing](screenshots/courses.png)

### 📖 Course Details

![Course Details](screenshots/course-details.png)

---

## ✨ Features

### 👨‍💼 Admin Module

- Admin Authentication
- Admin Dashboard
- Course Management
- Student Management
- Role-Based Access Control

### 👨‍🎓 Student Module

- Student Registration and Login
- Browse Available Courses
- View Course Details
- Enroll in Courses
- View Enrolled Courses
- Student Dashboard
- Profile Management

### 🔧 In Development

- Start Learning Module
- Embedded YouTube Video Lessons
- PDF Learning Materials
- Course Learning Resources
- Secure Access to Enrolled Course Materials

---

## 🛠️ Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Bootstrap, CSS |
| Backend | PHP, Laravel |
| API Integration | REST API, Axios |
| Database | TiDB Cloud (MySQL Compatible) |
| Authentication | Laravel API Token Authentication |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |
| Build Tool | Vite |

---

## 🏗️ Project Architecture

```text
SkillSphere/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   └── assets/
│   ├── package.json
│   └── .env.example
│
├── backend/
│   ├── app/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/
│   ├── config/
│   ├── public/
│   ├── composer.json
│   └── .env.example
│
├── screenshots/
│   ├── home.png
│   ├── register.png
│   ├── login.png
│   ├── student-dashboard.png
│   ├── admin-dashboard.png
│   ├── courses.png
│   └── course-details.png
│
└── README.md
```

---

## 🌐 Deployment

| Component | Platform |
|---|---|
| React Frontend | Vercel |
| Laravel Backend | Render |
| Database | TiDB Cloud |

### Live Application

🌐 **Frontend:** https://skill-sphere-eta-six.vercel.app/

⚙️ **Backend:** https://skillsphere-4jjj.onrender.com

---

## ⚙️ Installation & Setup

Follow these steps to run SkillSphere locally.

### Prerequisites

- Node.js and npm
- PHP 8.2+
- Composer
- MySQL-compatible database
- Git

### 1. Clone Repository

```bash
git clone https://github.com/shivamsccs2024-java/SkillSphere.git

cd SkillSphere
```

### 2. Frontend Setup

```bash
cd frontend

npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Start the React development server:

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

### 3. Backend Setup

Open another terminal:

```bash
cd backend

composer install
```

Create the environment file:

```bash
cp .env.example .env
```

Generate the Laravel application key:

```bash
php artisan key:generate
```

Configure your database credentials in the `.env` file.

Example:

```env
APP_NAME=SkillSphere
APP_ENV=local
APP_DEBUG=true

DB_CONNECTION=mysql
DB_HOST=your_database_host
DB_PORT=4000
DB_DATABASE=skillsphere_db
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
```

Run database migrations:

```bash
php artisan migrate
```

Start Laravel development server:

```bash
php artisan serve
```

Backend will run at:

```text
http://127.0.0.1:8000
```

---

## 🔐 Environment Configuration

Configure the required environment variables separately for frontend and backend.

**Frontend `.env`:**

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

**Backend `.env`:**

Configure your application key and database connection settings.

**Security Note:**

- Never commit `.env` files to GitHub.
- Never expose database passwords or API credentials.
- Never publish application secrets or authentication tokens.
- Use environment variables for production configuration.

---

## 🎯 Project Objective

The main objective of SkillSphere is to build a centralized learning platform where students can discover courses, enroll in programs, and follow structured learning journeys.

Through this project, I gained practical experience in:

- Full-Stack Web Application Development
- React.js Component-Based Development
- Laravel REST API Development
- Frontend and Backend Integration
- Database Design and Management
- Authentication and Role-Based Access
- Cloud Deployment and Configuration
- Git and GitHub Version Control

---

## 🚀 Future Enhancements

- Complete Online Learning Module
- Video-Based Course Learning
- PDF Learning Materials
- Course Progress Tracking
- Learning Resource Management
- Enhanced Student Learning Experience

---

## 👨‍💻 Developed By

**Siva Kumar**

Full Stack Developer

- GitHub: https://github.com/shivamsccs2024-java
- Project Repository: https://github.com/shivamsccs2024-java/SkillSphere

---

<p align="center">
  ⭐ If you find this project interesting, feel free to explore the repository and share your feedback!
</p>