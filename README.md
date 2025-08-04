# 🚀 Mention Dashboard Platform

A comprehensive full-stack dashboard application built with Spring Boot backend and React frontend, featuring task management, polling system, team collaboration, and email integration.

## ✨ Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (Manager/Employee)
- Secure login/logout functionality

### 📋 Task Management
- Create, view, update, and delete tasks
- Assign tasks to specific employees
- Task status tracking (Pending, In Progress, Completed)
- Priority levels (Low, Medium, High)
- Due date management
- Email notifications for task assignments

### 🗳️ Polling System
- Create polls with multiple options
- Real-time voting functionality
- Poll results and statistics
- Active/inactive poll management
- Email notifications for new polls

### 👥 Team Management
- Team creation and management
- Member assignment and roles
- Team collaboration features

### 📧 Outlook Integration
- Email composition and sending
- Inbox management
- Email notifications for system events

### 📊 Dashboard Overview
- Real-time statistics and metrics
- Task and poll summaries
- User activity tracking

## 🛠️ Technology Stack

### Backend
- **Java 17** - Programming language
- **Spring Boot 3.x** - Application framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Data persistence
- **PostgreSQL** - Database
- **JWT** - Token-based authentication
- **Maven** - Build tool

### Frontend
- **React 18** - UI framework
- **TailwindCSS** - Styling
- **Axios** - HTTP client
- **React Router** - Navigation
- **npm** - Package manager

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- Git installed

### Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <your-github-repo-url>
   cd Mention-Dashboard-Platform-main
   ```

2. **Start the application**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - Database: localhost:5432

### Default Credentials

#### Manager Account
- **Email**: manager@company.com
- **Password**: password123
- **Role**: MANAGER

#### Employee Account
- **Email**: employee1@company.com
- **Password**: password123
- **Role**: EMPLOYEE

## 📁 Project Structure

```
Mention-Dashboard-Platform-main/
├── backend/                          # Spring Boot backend
│   ├── src/main/java/com/dashboard/
│   │   ├── controller/               # REST API controllers
│   │   ├── service/                  # Business logic services
│   │   ├── repository/               # Data access layer
│   │   ├── model/                    # Entity models
│   │   ├── dto/                      # Data transfer objects
│   │   ├── security/                 # Security configuration
│   │   └── config/                   # Application configuration
│   ├── src/main/resources/
│   │   └── application.yml           # Application properties
│   └── Dockerfile                    # Backend container configuration
├── frontend/                         # React frontend
│   ├── src/
│   │   ├── components/               # React components
│   │   ├── pages/                    # Page components
│   │   ├── services/                 # API services
│   │   └── utils/                    # Utility functions
│   ├── public/                       # Static assets
│   └── Dockerfile                    # Frontend container configuration
├── docker-compose.yml                # Multi-container orchestration
└── README.md                         # Project documentation
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info

### Tasks
- `GET /api/tasks` - Get tasks for current user
- `POST /api/tasks` - Create new task (Manager only)
- `PUT /api/tasks/{id}/status` - Update task status
- `DELETE /api/tasks/{id}` - Delete task (Manager only)

### Polls
- `GET /api/polls` - Get active polls
- `POST /api/polls` - Create new poll (Manager only)
- `POST /api/polls/{id}/vote` - Vote on poll
- `GET /api/polls/{id}/results` - Get poll results
- `PUT /api/polls/{id}/close` - Close poll (Manager only)

### Users
- `GET /api/users` - Get all users (Manager only)
- `GET /api/users/role/{role}` - Get users by role

## 🐳 Docker Commands

### Start the application
```bash
docker-compose up -d
```

### View logs
```bash
docker-compose logs -f
```

### Stop the application
```bash
docker-compose down
```

### Rebuild containers
```bash
docker-compose build
docker-compose up -d
```

## 🔍 Troubleshooting

### Common Issues

1. **Port conflicts**: Ensure ports 3000, 8080, and 5432 are available
2. **Docker not running**: Start Docker Desktop before running docker-compose
3. **Database connection**: Wait for PostgreSQL to fully start before accessing the application

### Logs
- Backend logs: `docker-compose logs backend`
- Frontend logs: `docker-compose logs frontend`
- Database logs: `docker-compose logs postgres`

## 🚀 Deployment

### Production Deployment
1. Update environment variables in `docker-compose.yml`
2. Configure production database
3. Set up SSL certificates
4. Deploy using Docker or Kubernetes

### Environment Variables
- `DB_HOST`: Database host
- `DB_PORT`: Database port
- `DB_NAME`: Database name
- `DB_USER`: Database username
- `DB_PASSWORD`: Database password
- `JWT_SECRET`: JWT signing secret

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team

---

**Built with ❤️ using Spring Boot and React** 