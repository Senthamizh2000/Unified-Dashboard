# Dashboard Management System - Setup Guide

## 🎯 Project Overview
A full-stack dashboard application with task management, polling system, and email notifications.

**Tech Stack:**
- **Backend**: Spring Boot 3.2.0 (Java 17) + PostgreSQL
- **Frontend**: React.js + TailwindCSS
- **Database**: PostgreSQL
- **Containerization**: Docker

## ✅ What's Already Installed

### System Dependencies
- ✅ **Node.js v22.13.1**
- ✅ **npm v10.9.2**
- ✅ **Java 17 JDK** (via winget)
- 🔄 **Docker Desktop** (installing via winget)

### VS Code Extensions
- ✅ **Java Extension Pack** (includes Maven support)
- ✅ **TypeScript support**
- ✅ **TailwindCSS IntelliSense**
- ✅ **Docker extension**

## 🚀 How to Run the Application

### Option 1: Using Docker (Recommended - Easiest)

**Prerequisites:**
- Docker Desktop must be running

**Steps:**
1. **Start Docker Desktop** (from Windows Start menu)
2. **Open a new PowerShell terminal** (to refresh PATH)
3. **Navigate to project directory:**
   ```powershell
   cd "C:\Users\Chandrapatla\OneDrive\Desktop\Mention-Dashboard-Platform-main"
   ```
4. **Run the application:**
   ```powershell
   docker-compose up -d
   ```
5. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - Database: localhost:5432

**To stop the application:**
```powershell
docker-compose down
```

### Option 2: Local Development Setup

**Prerequisites:**
- Java 17 (already installed)
- Maven (needs to be installed)
- PostgreSQL (needs to be installed)

#### Step 1: Install Maven
```powershell
# Download Maven manually from: https://maven.apache.org/download.cgi
# Extract to C:\Program Files\Apache\maven
# Add to PATH: C:\Program Files\Apache\maven\bin
```

#### Step 2: Install PostgreSQL
```powershell
winget install PostgreSQL.PostgreSQL
```

#### Step 3: Setup Database
1. **Start PostgreSQL service**
2. **Create database:**
   ```sql
   CREATE DATABASE dashboard_db;
   CREATE USER postgres WITH PASSWORD 'password123';
   GRANT ALL PRIVILEGES ON DATABASE dashboard_db TO postgres;
   ```

#### Step 4: Run Backend
```powershell
cd backend
mvn clean install
mvn spring-boot:run
```

#### Step 5: Run Frontend
```powershell
cd frontend
npm start
```

## 🔧 Configuration

### Environment Variables (Optional)
Create a `.env` file in the root directory:
```env
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
JWT_SECRET=your-super-secret-jwt-key
```

### Email Setup (Optional)
To enable email notifications:
1. Enable 2-factor authentication on Gmail
2. Generate an app password
3. Set environment variables above

## 👥 Sample Users

**Manager Account:**
- Email: manager@company.com
- Password: password123

**Employee Accounts:**
- Email: employee1@company.com
- Password: password123
- Email: employee2@company.com
- Password: password123
- Email: employee3@company.com
- Password: password123

## 📁 Project Structure

```
Mention-Dashboard-Platform-main/
├── backend/                    # Spring Boot API
│   ├── src/main/java/com/dashboard/
│   │   ├── controller/         # REST endpoints
│   │   ├── service/           # Business logic
│   │   ├── repository/        # Data access
│   │   ├── model/             # Database entities
│   │   └── security/          # JWT authentication
│   └── pom.xml               # Maven dependencies
├── frontend/                  # React application
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/            # Page components
│   │   └── services/         # API calls
│   └── package.json          # Node.js dependencies
├── docker-compose.yml        # Docker orchestration
└── README.md                 # Project documentation
```

## 🛠️ Development Tools

### VS Code Extensions (Already Installed)
- **Java Extension Pack**: Java development support
- **TypeScript**: TypeScript/JavaScript support
- **TailwindCSS IntelliSense**: CSS framework support
- **Docker**: Container management

### Recommended Additional Extensions
- **ES7+ React/Redux/React-Native snippets**
- **Prettier - Code formatter**
- **ESLint**
- **GitLens**

## 🔍 Troubleshooting

### Common Issues

1. **Java not recognized:**
   - Restart terminal or computer
   - Check PATH environment variable

2. **Docker not working:**
   - Ensure Docker Desktop is running
   - Restart terminal after Docker installation

3. **Port conflicts:**
   - Check if ports 3000, 8080, or 5432 are in use
   - Stop conflicting services

4. **Database connection issues:**
   - Ensure PostgreSQL is running
   - Check database credentials in application.yml

### Useful Commands

```powershell
# Check Java version
java --version

# Check Docker version
docker --version

# Check Node.js version
node --version

# Check npm version
npm --version

# List running containers
docker ps

# View application logs
docker-compose logs

# Restart services
docker-compose restart
```

## 📚 API Documentation

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Tasks
- `GET /api/tasks` - Get user's tasks
- `POST /api/tasks` - Create task (Manager only)
- `PUT /api/tasks/{id}/status` - Update task status

### Polls
- `GET /api/polls` - Get active polls
- `POST /api/polls` - Create poll (Manager only)
- `POST /api/polls/{id}/vote` - Vote in poll

## 🎉 Getting Started

1. **Choose your preferred method** (Docker recommended)
2. **Follow the setup steps** above
3. **Access the application** at http://localhost:3000
4. **Login with sample credentials** (see Sample Users section)
5. **Explore the features:**
   - Create and manage tasks
   - Create polls for team decisions
   - View analytics and reports

## 📞 Support

If you encounter issues:
1. Check the troubleshooting section
2. Review the logs for error messages
3. Ensure all dependencies are properly installed
4. Restart services if needed

---

**Happy Coding! 🚀** 